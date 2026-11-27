import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  INITIAL_BRANDS,
  INITIAL_CATEGORIES,
  STORE_INFO,
  VALIDATION_LIMITS,
} from '@/src/config/store';
import { db } from '@/src/lib/firebase';
import { handleFirestoreError, OperationType } from '@/src/lib/firestoreError';
import {
  DEMO_BANNERS,
  DEMO_CONTENT_POSTS,
  DEMO_PRODUCTS,
} from '@/src/services/seedData';
import type {
  AuditLog,
  Banner,
  Brand,
  Category,
  ContentPost,
  Favorite,
  InventoryItem,
  Order,
  Product,
  Quote,
  RoleAssignment,
  ServiceOrder,
  StoreSettings,
  UserProfile,
} from '@/src/types/domain';

function clampStr(value: string | undefined, max: number): string {
  return (value ?? '').trim().slice(0, max);
}

export function generateSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  const ts = Date.now().toString(36);
  return `${prefix}-${ts}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
}

export function generateProtocol(prefix: 'ORC' | 'OS' | 'PED'): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  const year = new Date().getFullYear();
  return `${prefix}-${year}-${num}`;
}

export async function recordAuditLog(params: {
  actorUid: string;
  actorEmail: string;
  actorRole: 'funcionario' | 'administrador';
  action: string;
  targetCollection: string;
  targetId: string;
  summary: string;
}): Promise<void> {
  const id = generateSafeId('log');
  try {
    await setDoc(doc(db, 'audit_logs', id), {
      id,
      actorUid: params.actorUid,
      actorEmail: clampStr(params.actorEmail, VALIDATION_LIMITS.emailMaxLength),
      actorRole: params.actorRole,
      action: clampStr(params.action, 80),
      targetCollection: clampStr(params.targetCollection, 60),
      targetId: clampStr(params.targetId, 128),
      summary: clampStr(params.summary, VALIDATION_LIMITS.summaryMaxLength),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `audit_logs/${id}`);
  }
}

export interface PublicCatalogBundle {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  banners: Banner[];
  posts: ContentPost[];
  settings: StoreSettings;
  usingDemoFallback: boolean;
}

const DEFAULT_PUBLIC_SETTINGS: StoreSettings = {
  id: 'public',
  companyName: STORE_INFO.companyName,
  tradeName: STORE_INFO.tradeName,
  phone: STORE_INFO.phone,
  whatsappNumber: STORE_INFO.whatsappNumber,
  address: STORE_INFO.address,
  instagramUrl: STORE_INFO.instagramUrl,
  storeHours: STORE_INFO.storeHours,
  transactionalCommerceEnabled: false,
  updatedAt: '2026-11-01T12:00:00Z',
  updatedBy: 'system',
};

export async function fetchPublicCatalogData(): Promise<PublicCatalogBundle> {
  try {
    const [prodSnap, catSnap, brandSnap, bannerSnap, postSnap, settingsSnap] = await Promise.all([
      getDocs(query(collection(db, 'products'), where('active', '==', true))),
      getDocs(query(collection(db, 'categories'), where('active', '==', true))),
      getDocs(query(collection(db, 'brands'), where('active', '==', true))),
      getDocs(query(collection(db, 'banners'), where('active', '==', true))),
      getDocs(query(collection(db, 'content_posts'), where('active', '==', true))),
      getDoc(doc(db, 'settings', 'public')),
    ]);

    const dbProducts = prodSnap.docs.map((d) => d.data() as Product);
    const dbCategories = catSnap.docs
      .map((d) => d.data() as Category)
      .sort((a, b) => a.order - b.order);
    const dbBrands = brandSnap.docs
      .map((d) => d.data() as Brand)
      .sort((a, b) => a.name.localeCompare(b.name));
    const dbBanners = bannerSnap.docs
      .map((d) => d.data() as Banner)
      .sort((a, b) => a.sortOrder - b.sortOrder);
    const dbPosts = postSnap.docs.map((d) => d.data() as ContentPost);

    const hasRealProducts = dbProducts.some((p) => !p.isDemo);
    const usingDemoFallback = dbProducts.length === 0;

    return {
      products: usingDemoFallback
        ? DEMO_PRODUCTS
        : hasRealProducts
          ? dbProducts.filter((p) => !p.isDemo)
          : dbProducts,
      categories:
        dbCategories.length > 0
          ? dbCategories
          : INITIAL_CATEGORIES.map((c) => ({
              ...c,
              active: true,
              createdAt: '',
              updatedAt: '',
            })),
      brands:
        dbBrands.length > 0
          ? dbBrands
          : INITIAL_BRANDS.map((b) => ({
              ...b,
              active: true,
              createdAt: '',
              updatedAt: '',
            })),
      banners: dbBanners.length > 0 ? dbBanners : DEMO_BANNERS,
      posts: dbPosts.length > 0 ? dbPosts : DEMO_CONTENT_POSTS,
      settings: settingsSnap.exists()
        ? (settingsSnap.data() as StoreSettings)
        : DEFAULT_PUBLIC_SETTINGS,
      usingDemoFallback,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'products');
  }
}

export async function fetchProductById(productId: string): Promise<Product | null> {
  const demoMatch = DEMO_PRODUCTS.find((p) => p.id === productId);
  try {
    const snap = await getDoc(doc(db, 'products', productId));
    if (snap.exists()) {
      return snap.data() as Product;
    }
    return demoMatch ?? null;
  } catch (error) {
    if (demoMatch) return demoMatch;
    handleFirestoreError(error, OperationType.GET, `products/${productId}`);
  }
}

export async function incrementProductView(product: Product): Promise<void> {
  if (product.isDemo) return;
  try {
    await updateDoc(doc(db, 'products', product.id), {
      viewsCount: (product.viewsCount || 0) + 1,
    });
  } catch {
    // Non-critical telemetry for verified viewers
  }
}

export async function createQuote(params: {
  userId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  productId?: string;
  productName?: string;
  subject: string;
  message: string;
}): Promise<Quote> {
  const id = generateSafeId('orc');
  const protocol = generateProtocol('ORC');
  const payload = {
    id,
    protocol,
    userId: params.userId,
    customerName: clampStr(params.customerName, VALIDATION_LIMITS.displayNameMaxLength),
    customerPhone: clampStr(params.customerPhone, VALIDATION_LIMITS.phoneMaxLength),
    customerEmail: clampStr(params.customerEmail, VALIDATION_LIMITS.emailMaxLength),
    ...(params.productId ? { productId: clampStr(params.productId, 128) } : {}),
    ...(params.productName ? { productName: clampStr(params.productName, 180) } : {}),
    subject: clampStr(params.subject, VALIDATION_LIMITS.subjectMaxLength),
    message: clampStr(params.message, VALIDATION_LIMITS.messageMaxLength),
    status: 'Recebido' as const,
    history: [
      {
        status: 'Recebido',
        note: 'Solicitação enviada pela plataforma JM DRUMS 360°.',
        actorName: clampStr(params.customerName, 80),
        timestamp: new Date().toISOString(),
      },
    ],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    updatedBy: params.userId,
  };

  try {
    await setDoc(doc(db, 'quotes', id), payload);
    return payload as unknown as Quote;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `quotes/${id}`);
  }
}

export async function fetchUserQuotes(userId: string): Promise<Quote[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'quotes'), where('userId', '==', userId), orderBy('createdAt', 'desc')),
    );
    return snap.docs.map((d) => d.data() as Quote);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'quotes');
  }
}

export async function createServiceOrder(params: {
  userId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  instrumentType: string;
  brandModel?: string;
  problemDescription: string;
  desiredService: string;
  imageUrls: string[];
}): Promise<ServiceOrder> {
  const id = generateSafeId('os');
  const protocol = generateProtocol('OS');
  const payload = {
    id,
    protocol,
    userId: params.userId,
    customerName: clampStr(params.customerName, VALIDATION_LIMITS.displayNameMaxLength),
    customerPhone: clampStr(params.customerPhone, VALIDATION_LIMITS.phoneMaxLength),
    customerEmail: clampStr(params.customerEmail, VALIDATION_LIMITS.emailMaxLength),
    instrumentType: clampStr(params.instrumentType, 80),
    ...(params.brandModel ? { brandModel: clampStr(params.brandModel, 160) } : {}),
    problemDescription: clampStr(params.problemDescription, VALIDATION_LIMITS.problemMaxLength),
    desiredService: clampStr(params.desiredService, VALIDATION_LIMITS.desiredServiceMaxLength),
    imageUrls: params.imageUrls.slice(0, 10),
    status: 'Solicitação recebida' as const,
    history: [
      {
        status: 'Solicitação recebida',
        note: 'Ordem de serviço aberta pelo cliente na plataforma.',
        actorName: clampStr(params.customerName, 80),
        timestamp: new Date().toISOString(),
      },
    ],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    updatedBy: params.userId,
  };

  try {
    await setDoc(doc(db, 'service_orders', id), payload);

    // Record service_images metadata docs for uploaded files
    if (params.imageUrls.length > 0) {
      const batch = writeBatch(db);
      params.imageUrls.slice(0, 10).forEach((url, idx) => {
        const imgId = generateSafeId(`simg${idx}`);
        batch.set(doc(db, 'service_images', imgId), {
          id: imgId,
          serviceOrderId: id,
          url: clampStr(url, VALIDATION_LIMITS.urlMaxLength),
          stage: 'entrada',
          uploadedBy: params.userId,
          createdAt: serverTimestamp(),
        });
      });
      await batch.commit();
    }

    return payload as unknown as ServiceOrder;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `service_orders/${id}`);
  }
}

export async function fetchUserServiceOrders(userId: string): Promise<ServiceOrder[]> {
  try {
    const snap = await getDocs(
      query(
        collection(db, 'service_orders'),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc'),
      ),
    );
    return snap.docs.map((d) => d.data() as ServiceOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'service_orders');
  }
}

export async function respondClientServiceApproval(params: {
  order: ServiceOrder;
  userId: string;
  userName: string;
  decision: 'Serviço aprovado' | 'Cancelado';
}): Promise<void> {
  const newHistory = [
    ...(params.order.history || []),
    {
      status: params.decision,
      note:
        params.decision === 'Serviço aprovado'
          ? 'Cliente aprovou o orçamento pela Área do Cliente.'
          : 'Cliente cancelou a solicitação.',
      actorName: clampStr(params.userName, 80),
      timestamp: new Date().toISOString(),
    },
  ];
  try {
    await updateDoc(doc(db, 'service_orders', params.order.id), {
      status: params.decision,
      history: newHistory,
      updatedAt: serverTimestamp(),
      updatedBy: params.userId,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `service_orders/${params.order.id}`);
  }
}

export async function fetchUserFavorites(userId: string): Promise<Favorite[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'favorites'), where('userId', '==', userId)),
    );
    return snap.docs.map((d) => d.data() as Favorite);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'favorites');
  }
}

export async function toggleFavoriteProduct(
  userId: string,
  productId: string,
  existingFav?: Favorite,
): Promise<boolean> {
  if (existingFav) {
    try {
      await deleteDoc(doc(db, 'favorites', existingFav.id));
      return false;
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `favorites/${existingFav.id}`);
    }
  } else {
    const id = `${userId}_${productId}`.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128);
    try {
      await setDoc(doc(db, 'favorites', id), {
        id,
        userId,
        productId,
        createdAt: serverTimestamp(),
      });
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `favorites/${id}`);
    }
  }
}

export async function fetchUserOrders(userId: string): Promise<Order[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'orders'), where('userId', '==', userId), orderBy('createdAt', 'desc')),
    );
    return snap.docs.map((d) => d.data() as Order);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'orders');
  }
}

// ==================== ADMIN & STAFF SERVICES ====================

export interface AdminDashboardBundle {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  inventory: InventoryItem[];
  quotes: Quote[];
  serviceOrders: ServiceOrder[];
  users: UserProfile[];
  roles: RoleAssignment[];
  banners: Banner[];
  posts: ContentPost[];
  settings: StoreSettings;
  auditLogs: AuditLog[];
}

export async function fetchAdminDashboardData(): Promise<AdminDashboardBundle> {
  try {
    const [
      prodRes,
      catRes,
      brandRes,
      invRes,
      quoteRes,
      osRes,
      userRes,
      roleRes,
      bannerRes,
      postRes,
      settingsRes,
      auditRes,
    ] = await Promise.allSettled([
      getDocs(collection(db, 'products')),
      getDocs(collection(db, 'categories')),
      getDocs(collection(db, 'brands')),
      getDocs(collection(db, 'inventory')),
      getDocs(collection(db, 'quotes')),
      getDocs(collection(db, 'service_orders')),
      getDocs(collection(db, 'users')),
      getDocs(collection(db, 'roles')),
      getDocs(collection(db, 'banners')),
      getDocs(collection(db, 'content_posts')),
      getDoc(doc(db, 'settings', 'public')),
      getDocs(collection(db, 'audit_logs')),
    ]);

    const products =
      prodRes.status === 'fulfilled'
        ? prodRes.value.docs.map((d) => d.data() as Product)
        : (await getDocs(query(collection(db, 'products'), where('active', '==', true)))).docs.map(
            (d) => d.data() as Product,
          );

    const categories =
      catRes.status === 'fulfilled'
        ? catRes.value.docs.map((d) => d.data() as Category).sort((a, b) => a.order - b.order)
        : (await getDocs(query(collection(db, 'categories'), where('active', '==', true)))).docs
            .map((d) => d.data() as Category)
            .sort((a, b) => a.order - b.order);

    const brands =
      brandRes.status === 'fulfilled'
        ? brandRes.value.docs
            .map((d) => d.data() as Brand)
            .sort((a, b) => a.name.localeCompare(b.name))
        : (await getDocs(query(collection(db, 'brands'), where('active', '==', true)))).docs
            .map((d) => d.data() as Brand)
            .sort((a, b) => a.name.localeCompare(b.name));

    const banners =
      bannerRes.status === 'fulfilled'
        ? bannerRes.value.docs
            .map((d) => d.data() as Banner)
            .sort((a, b) => a.sortOrder - b.sortOrder)
        : (await getDocs(query(collection(db, 'banners'), where('active', '==', true)))).docs
            .map((d) => d.data() as Banner)
            .sort((a, b) => a.sortOrder - b.sortOrder);

    const posts =
      postRes.status === 'fulfilled'
        ? postRes.value.docs.map((d) => d.data() as ContentPost)
        : (
            await getDocs(query(collection(db, 'content_posts'), where('active', '==', true)))
          ).docs.map((d) => d.data() as ContentPost);

    return {
      products,
      categories,
      brands,
      inventory:
        invRes.status === 'fulfilled'
          ? invRes.value.docs.map((d) => d.data() as InventoryItem)
          : [],
      quotes:
        quoteRes.status === 'fulfilled'
          ? quoteRes.value.docs.map((d) => d.data() as Quote)
          : [],
      serviceOrders:
        osRes.status === 'fulfilled'
          ? osRes.value.docs.map((d) => d.data() as ServiceOrder)
          : [],
      users:
        userRes.status === 'fulfilled'
          ? userRes.value.docs.map((d) => d.data() as UserProfile)
          : [],
      roles:
        roleRes.status === 'fulfilled'
          ? roleRes.value.docs.map((d) => d.data() as RoleAssignment)
          : [],
      banners,
      posts,
      settings:
        settingsRes.status === 'fulfilled' && settingsRes.value.exists()
          ? (settingsRes.value.data() as StoreSettings)
          : DEFAULT_PUBLIC_SETTINGS,
      auditLogs:
        auditRes.status === 'fulfilled'
          ? auditRes.value.docs.map((d) => d.data() as AuditLog)
          : [],
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admin_dashboard');
  }
}

export async function saveProductAdmin(
  product: Omit<Product, 'createdAt' | 'updatedAt' | 'viewsCount'> & { viewsCount?: number },
  isNew: boolean,
  actor: { uid: string; email: string; role: 'funcionario' | 'administrador' },
): Promise<void> {
  const payload = {
    id: product.id,
    name: clampStr(product.name, VALIDATION_LIMITS.productNameMaxLength),
    brandId: product.brandId,
    brandName: clampStr(product.brandName, VALIDATION_LIMITS.brandNameMaxLength),
    model: clampStr(product.model, VALIDATION_LIMITS.modelMaxLength),
    categoryId: product.categoryId,
    categoryName: clampStr(product.categoryName, VALIDATION_LIMITS.brandNameMaxLength),
    condition: product.condition,
    yearKnown: Boolean(product.yearKnown),
    ...(product.yearKnown && product.year ? { year: Number(product.year) } : {}),
    ...(product.usageMarks
      ? { usageMarks: clampStr(product.usageMarks, VALIDATION_LIMITS.usageMarksMaxLength) }
      : {}),
    isRareOrVintage: Boolean(product.isRareOrVintage),
    partZone: product.partZone,
    description: clampStr(product.description, VALIDATION_LIMITS.descriptionMaxLength),
    ...(product.specs ? { specs: clampStr(product.specs, VALIDATION_LIMITS.specsMaxLength) } : {}),
    price: Math.max(0, Number(product.price) || 0),
    showPrice: Boolean(product.showPrice),
    stockQty: Math.max(0, Number(product.stockQty) || 0),
    available: Boolean(product.available),
    active: Boolean(product.active),
    featured: Boolean(product.featured),
    isDemo: Boolean(product.isDemo),
    viewsCount: product.viewsCount ?? 0,
    imageUrls: product.imageUrls.slice(0, 12),
    updatedAt: serverTimestamp(),
    updatedBy: actor.uid,
  };

  try {
    if (isNew) {
      await setDoc(doc(db, 'products', product.id), {
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'products', product.id), payload);
    }

    await setDoc(doc(db, 'inventory', `inv-${product.id}`), {
      id: `inv-${product.id}`,
      productId: product.id,
      sku: `JM-${product.id.slice(-6).toUpperCase()}`,
      quantity: payload.stockQty,
      minStock: 1,
      location: 'Showroom São Caetano do Sul',
      updatedAt: serverTimestamp(),
      updatedBy: actor.uid,
    });

    await recordAuditLog({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorRole: actor.role,
      action: isNew ? 'CREATE_PRODUCT' : 'UPDATE_PRODUCT',
      targetCollection: 'products',
      targetId: product.id,
      summary: `${isNew ? 'Cadastrou' : 'Atualizou'} produto "${payload.name}" (Disponível: ${payload.available ? 'Sim' : 'Não'})`,
    });
  } catch (error) {
    handleFirestoreError(
      error,
      isNew ? OperationType.CREATE : OperationType.UPDATE,
      `products/${product.id}`,
    );
  }
}

export async function deleteProductAdmin(
  productId: string,
  productName: string,
  actor: { uid: string; email: string; role: 'funcionario' | 'administrador' },
): Promise<void> {
  try {
    await deleteDoc(doc(db, 'products', productId));
    await recordAuditLog({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorRole: actor.role,
      action: 'DELETE_PRODUCT',
      targetCollection: 'products',
      targetId: productId,
      summary: `Excluiu produto "${productName}"`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `products/${productId}`);
  }
}

export async function updateQuoteAdmin(
  quote: Quote,
  updates: {
    status: Quote['status'];
    quotedValue?: number;
    adminNotes?: string;
    noteText: string;
  },
  actor: { uid: string; email: string; role: 'funcionario' | 'administrador' },
): Promise<void> {
  const nextHistory = [
    ...(quote.history || []),
    {
      status: updates.status,
      note: clampStr(updates.noteText || `Status alterado para ${updates.status}`, 400),
      actorName: actor.email,
      timestamp: new Date().toISOString(),
    },
  ];
  try {
    await updateDoc(doc(db, 'quotes', quote.id), {
      status: updates.status,
      ...(updates.quotedValue !== undefined
        ? { quotedValue: Math.max(0, Number(updates.quotedValue)) }
        : {}),
      ...(updates.adminNotes !== undefined
        ? { adminNotes: clampStr(updates.adminNotes, VALIDATION_LIMITS.adminNotesMaxLength) }
        : {}),
      history: nextHistory,
      updatedAt: serverTimestamp(),
      updatedBy: actor.uid,
    });
    await recordAuditLog({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorRole: actor.role,
      action: 'UPDATE_QUOTE',
      targetCollection: 'quotes',
      targetId: quote.id,
      summary: `Atualizou orçamento ${quote.protocol} para "${updates.status}"`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `quotes/${quote.id}`);
  }
}

export async function updateServiceOrderAdmin(
  order: ServiceOrder,
  updates: {
    status: ServiceOrder['status'];
    estimatedValue?: number;
    workPerformed?: string;
    technicianNotes?: string;
    imageUrls?: string[];
    noteText: string;
  },
  actor: { uid: string; email: string; role: 'funcionario' | 'administrador' },
): Promise<void> {
  const nextHistory = [
    ...(order.history || []),
    {
      status: updates.status,
      note: clampStr(updates.noteText || `Etapa atualizada para ${updates.status}`, 400),
      actorName: actor.email,
      timestamp: new Date().toISOString(),
    },
  ];
  try {
    await updateDoc(doc(db, 'service_orders', order.id), {
      status: updates.status,
      ...(updates.estimatedValue !== undefined
        ? { estimatedValue: Math.max(0, Number(updates.estimatedValue)) }
        : {}),
      ...(updates.workPerformed !== undefined
        ? { workPerformed: clampStr(updates.workPerformed, 2000) }
        : {}),
      ...(updates.technicianNotes !== undefined
        ? { technicianNotes: clampStr(updates.technicianNotes, 1500) }
        : {}),
      ...(updates.imageUrls !== undefined ? { imageUrls: updates.imageUrls.slice(0, 10) } : {}),
      history: nextHistory,
      updatedAt: serverTimestamp(),
      updatedBy: actor.uid,
    });
    await recordAuditLog({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorRole: actor.role,
      action: 'UPDATE_SERVICE_ORDER',
      targetCollection: 'service_orders',
      targetId: order.id,
      summary: `Atualizou OS ${order.protocol} para "${updates.status}"`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `service_orders/${order.id}`);
  }
}

export async function saveContentPostAdmin(
  post: Omit<ContentPost, 'createdAt' | 'updatedAt' | 'updatedBy'>,
  isNew: boolean,
  actor: { uid: string; email: string; role: 'funcionario' | 'administrador' },
): Promise<void> {
  const payload = {
    id: post.id,
    title: clampStr(post.title, 160),
    category: post.category,
    summary: clampStr(post.summary, VALIDATION_LIMITS.summaryMaxLength),
    ...(post.body ? { body: clampStr(post.body, VALIDATION_LIMITS.bodyMaxLength) } : {}),
    ...(post.videoUrl ? { videoUrl: clampStr(post.videoUrl, VALIDATION_LIMITS.urlMaxLength) } : {}),
    ...(post.thumbnailUrl
      ? { thumbnailUrl: clampStr(post.thumbnailUrl, VALIDATION_LIMITS.urlMaxLength) }
      : {}),
    featured: Boolean(post.featured),
    active: Boolean(post.active),
    isDemo: Boolean(post.isDemo),
    updatedAt: serverTimestamp(),
    updatedBy: actor.uid,
  };
  try {
    if (isNew) {
      await setDoc(doc(db, 'content_posts', post.id), {
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'content_posts', post.id), payload);
    }
    await recordAuditLog({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorRole: actor.role,
      action: isNew ? 'CREATE_CONTENT_POST' : 'UPDATE_CONTENT_POST',
      targetCollection: 'content_posts',
      targetId: post.id,
      summary: `${isNew ? 'Publicou' : 'Atualizou'} conteúdo "${payload.title}"`,
    });
  } catch (error) {
    handleFirestoreError(
      error,
      isNew ? OperationType.CREATE : OperationType.UPDATE,
      `content_posts/${post.id}`,
    );
  }
}

export async function saveBannerAdmin(
  banner: Omit<Banner, 'createdAt' | 'updatedAt'>,
  isNew: boolean,
  actor: { uid: string; email: string; role: 'funcionario' | 'administrador' },
): Promise<void> {
  const payload = {
    id: banner.id,
    title: clampStr(banner.title, 160),
    ...(banner.subtitle ? { subtitle: clampStr(banner.subtitle, 400) } : {}),
    ...(banner.ctaLabel ? { ctaLabel: clampStr(banner.ctaLabel, 60) } : {}),
    ...(banner.ctaRoute ? { ctaRoute: clampStr(banner.ctaRoute, 200) } : {}),
    ...(banner.imageUrl ? { imageUrl: clampStr(banner.imageUrl, 1000) } : {}),
    active: Boolean(banner.active),
    sortOrder: Number(banner.sortOrder) || 1,
    isDemo: Boolean(banner.isDemo),
    updatedAt: serverTimestamp(),
  };
  try {
    if (isNew) {
      await setDoc(doc(db, 'banners', banner.id), {
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'banners', banner.id), payload);
    }
    await recordAuditLog({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorRole: actor.role,
      action: isNew ? 'CREATE_BANNER' : 'UPDATE_BANNER',
      targetCollection: 'banners',
      targetId: banner.id,
      summary: `${isNew ? 'Criou' : 'Atualizou'} banner "${payload.title}"`,
    });
  } catch (error) {
    handleFirestoreError(
      error,
      isNew ? OperationType.CREATE : OperationType.UPDATE,
      `banners/${banner.id}`,
    );
  }
}

export async function deleteContentPostAdmin(
  postId: string,
  postTitle: string,
  actor: { uid: string; email: string; role: 'funcionario' | 'administrador' },
): Promise<void> {
  try {
    await deleteDoc(doc(db, 'content_posts', postId));
    await recordAuditLog({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorRole: actor.role,
      action: 'DELETE_CONTENT_POST',
      targetCollection: 'content_posts',
      targetId: postId,
      summary: `Removeu publicação "${postTitle}"`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `content_posts/${postId}`);
  }
}

export async function deleteBannerAdmin(
  bannerId: string,
  bannerTitle: string,
  actor: { uid: string; email: string; role: 'funcionario' | 'administrador' },
): Promise<void> {
  try {
    await deleteDoc(doc(db, 'banners', bannerId));
    await recordAuditLog({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorRole: actor.role,
      action: 'DELETE_BANNER',
      targetCollection: 'banners',
      targetId: bannerId,
      summary: `Removeu banner "${bannerTitle}"`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `banners/${bannerId}`);
  }
}

export async function saveCategoryAdmin(
  category: { id: string; name: string; slug: string; order: number; active: boolean },
  isNew: boolean,
  actor: { uid: string; email: string; role: 'funcionario' | 'administrador' },
): Promise<void> {
  const payload = {
    id: category.id,
    name: clampStr(category.name, 80),
    slug: clampStr(category.slug, 80),
    order: Number(category.order) || 1,
    active: Boolean(category.active),
    updatedAt: serverTimestamp(),
  };
  try {
    if (isNew) {
      await setDoc(doc(db, 'categories', category.id), {
        ...payload,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'categories', category.id), payload);
    }
    await recordAuditLog({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorRole: actor.role,
      action: isNew ? 'CREATE_CATEGORY' : 'UPDATE_CATEGORY',
      targetCollection: 'categories',
      targetId: category.id,
      summary: `${isNew ? 'Criou' : 'Atualizou'} categoria "${payload.name}"`,
    });
  } catch (error) {
    handleFirestoreError(
      error,
      isNew ? OperationType.CREATE : OperationType.UPDATE,
      `categories/${category.id}`,
    );
  }
}

export async function saveUserRoleAdmin(
  targetUser: UserProfile,
  newRole: 'cliente' | 'funcionario' | 'administrador',
  permissions: string[],
  actor: { uid: string; email: string; role: 'funcionario' | 'administrador' },
): Promise<void> {
  try {
    await setDoc(doc(db, 'roles', targetUser.uid), {
      uid: targetUser.uid,
      email: targetUser.email,
      role: newRole,
      permissions,
      updatedBy: actor.uid,
      updatedAt: serverTimestamp(),
    });
    await updateDoc(doc(db, 'users', targetUser.uid), {
      role: newRole,
      updatedAt: serverTimestamp(),
    });
    await recordAuditLog({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorRole: actor.role,
      action: 'UPDATE_USER_ROLE',
      targetCollection: 'roles',
      targetId: targetUser.uid,
      summary: `Alterou perfil de ${targetUser.email} para "${newRole}"`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `roles/${targetUser.uid}`);
  }
}

export async function saveSettingsAdmin(
  settings: Omit<StoreSettings, 'updatedAt' | 'updatedBy'>,
  actor: { uid: string; email: string; role: 'funcionario' | 'administrador' },
): Promise<void> {
  try {
    await setDoc(doc(db, 'settings', 'public'), {
      ...settings,
      id: 'public',
      updatedAt: serverTimestamp(),
      updatedBy: actor.uid,
    });
    await recordAuditLog({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorRole: actor.role,
      action: 'UPDATE_SETTINGS',
      targetCollection: 'settings',
      targetId: 'public',
      summary: 'Atualizou configurações institucionais da loja',
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, 'settings/public');
  }
}

export async function seedInitialStructureAdmin(
  includeDemoProducts: boolean,
  actor: { uid: string; email: string; role: 'funcionario' | 'administrador' },
): Promise<void> {
  try {
    const batch = writeBatch(db);

    for (const cat of INITIAL_CATEGORIES) {
      batch.set(doc(db, 'categories', cat.id), {
        ...cat,
        active: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    for (const brand of INITIAL_BRANDS) {
      batch.set(doc(db, 'brands', brand.id), {
        ...brand,
        active: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    batch.set(doc(db, 'settings', 'public'), {
      ...DEFAULT_PUBLIC_SETTINGS,
      updatedAt: serverTimestamp(),
      updatedBy: actor.uid,
    });

    if (includeDemoProducts) {
      for (const prod of DEMO_PRODUCTS) {
        batch.set(doc(db, 'products', prod.id), {
          ...prod,
          isDemo: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          updatedBy: actor.uid,
        });
      }
      for (const banner of DEMO_BANNERS) {
        batch.set(doc(db, 'banners', banner.id), {
          ...banner,
          isDemo: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      for (const post of DEMO_CONTENT_POSTS) {
        batch.set(doc(db, 'content_posts', post.id), {
          ...post,
          isDemo: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          updatedBy: actor.uid,
        });
      }
    }

    await batch.commit();

    await recordAuditLog({
      actorUid: actor.uid,
      actorEmail: actor.email,
      actorRole: actor.role,
      action: 'SEED_INITIAL_STRUCTURE',
      targetCollection: 'settings',
      targetId: 'public',
      summary: `Inicializou categorias, marcas e configurações${includeDemoProducts ? ' com itens de demonstração' : ''}`,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'seed_initial_structure');
  }
}
