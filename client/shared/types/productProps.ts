import { Product } from "@/features/products/types/response";

export interface UpdateProductFormProps {
  product: Product;
  onClose: () => void;
  onSuccess: () => Promise<void>;
}

export interface DeleteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemName?: string;
  isDeleting?: boolean;
}

export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
}
