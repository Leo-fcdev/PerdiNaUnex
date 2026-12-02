import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { INITIAL_CLAIMS, INITIAL_ITEMS } from '../data/mockItems';
import { Category, ClaimRequest, Item, ItemType } from '../types';

export interface NewItemInput {
  name: string;
  description: string;
  category: Category;
  location: string;
  date: string;
  type: ItemType;
  imageUri?: string;
  securityQuestion?: string;
}

export interface NewClaimInput {
  item: Item;
  requesterName: string;
  requesterContact: string;
  proofDetail: string;
}

interface ToastState {
  message: string;
  tone: 'success' | 'info';
}

interface ItemsContextValue {
  items: Item[];
  claims: ClaimRequest[];
  toast: ToastState | null;
  showToast: (message: string, tone?: 'success' | 'info') => void;
  clearToast: () => void;
  addItem: (input: NewItemInput) => Item;
  getItemById: (id: string) => Item | undefined;
  submitClaim: (input: NewClaimInput) => ClaimRequest;
  updateClaimStatus: (claimId: string, status: 'confirmado' | 'recusado') => void;
}

const ItemsContext = createContext<ItemsContextValue | undefined>(undefined);

export const ItemsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Item[]>(INITIAL_ITEMS);
  const [claims, setClaims] = useState<ClaimRequest[]>(INITIAL_CLAIMS);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((message: string, tone: 'success' | 'info' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 3600);
  }, []);

  const clearToast = useCallback(() => setToast(null), []);

  const addItem = useCallback(
    (input: NewItemInput): Item => {
      const newItem: Item = {
        id: `item-${Date.now()}`,
        name: input.name.trim(),
        description: input.description.trim(),
        category: input.category,
        location: input.location.trim(),
        date: input.date.trim(),
        type: input.type,
        status: input.type === 'encontrado' ? 'no_balcao' : 'procurando',
        image: input.imageUri ? { uri: input.imageUri } : undefined,
        pickupLocation:
          input.type === 'encontrado'
            ? 'Secretaria Acadêmica — Balcão de Achados (08h às 21h)'
            : undefined,
        contactHint:
          input.type === 'perdido'
            ? 'Cadastrado por você nesta sessão — alertas ativos.'
            : undefined,
        securityQuestion: input.securityQuestion?.trim() || undefined,
        registeredByUser: true,
        createdAt: Date.now(),
      };

      setItems((prev) => [newItem, ...prev]);
      showToast(
        input.type === 'encontrado'
          ? 'Objeto encontrado publicado com sucesso!'
          : 'Registro de perda criado com sucesso!'
      );
      return newItem;
    },
    [showToast]
  );

  const getItemById = useCallback(
    (id: string) => items.find((item) => item.id === id),
    [items]
  );

  const submitClaim = useCallback(
    ({ item, requesterName, requesterContact, proofDetail }: NewClaimInput): ClaimRequest => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');

      const newClaim: ClaimRequest = {
        id: `claim-${Date.now()}`,
        itemId: item.id,
        itemName: item.name,
        itemLocation: item.location,
        itemType: item.type,
        requesterName: requesterName.trim(),
        requesterContact: requesterContact.trim(),
        proofDetail: proofDetail.trim(),
        status: 'em_verificacao',
        createdAtLabel: `Hoje, ${hh}:${mm}`,
      };

      setClaims((prev) => [newClaim, ...prev]);
      setItems((prev) =>
        prev.map((it) =>
          it.id === item.id
            ? { ...it, status: 'em_verificacao' }
            : it
        )
      );
      showToast(
        item.type === 'encontrado'
          ? 'Solicitação enviada! O balcão vai conferir seus detalhes.'
          : 'Contato registrado! Avisamos quem cadastrou a perda.'
      );
      return newClaim;
    },
    [showToast]
  );

  const updateClaimStatus = useCallback(
    (claimId: string, status: 'confirmado' | 'recusado') => {
      let targetItemId: string | null = null;
      setClaims((prev) =>
        prev.map((c) => {
          if (c.id === claimId) {
            targetItemId = c.itemId;
            return { ...c, status };
          }
          return c;
        })
      );

      if (targetItemId) {
        setItems((prev) =>
          prev.map((it) => {
            if (it.id !== targetItemId) return it;
            if (status === 'confirmado') {
              return { ...it, status: 'devolvido' };
            }
            return {
              ...it,
              status: it.type === 'encontrado' ? 'no_balcao' : 'procurando',
            };
          })
        );
      }

      showToast(
        status === 'confirmado'
          ? 'Dono confirmado! Objeto marcado como devolvido.'
          : 'Solicitação recusada. Objeto voltou a ficar disponível.',
        'info'
      );
    },
    [showToast]
  );

  const value = useMemo(
    () => ({
      items,
      claims,
      toast,
      showToast,
      clearToast,
      addItem,
      getItemById,
      submitClaim,
      updateClaimStatus,
    }),
    [items, claims, toast, showToast, clearToast, addItem, getItemById, submitClaim, updateClaimStatus]
  );

  return <ItemsContext.Provider value={value}>{children}</ItemsContext.Provider>;
};

export function useItems(): ItemsContextValue {
  const ctx = useContext(ItemsContext);
  if (!ctx) {
    throw new Error('useItems deve ser usado dentro de ItemsProvider');
  }
  return ctx;
}
