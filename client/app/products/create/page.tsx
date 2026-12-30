
"use client";

import { useRouter } from "next/navigation";
import { Controller, FormProvider, useForm } from "react-hook-form";

import {
  createProductFields,
  defaultValues,
} from "@/features/products/constants/createProductFields";
import productsFacade from "@/features/products/facade/product.facade";
import type { ProductRequest } from "@/features/products/types/request";
import BackButton from "@/shared/components/ui/BackButton";
import FileUpload from "@/shared/components/ui/FileUpload";
import DynamicInput from "@/shared/components/ui/Input";
import { useNotification } from "@/shared/providers/NotificationProvider";

export default function CreateProductForm() {
  const router = useRouter();
  const { notify } = useNotification();

  const methods = useForm<ProductRequest>({
    defaultValues,
  });

  const onSubmit = async (data: ProductRequest): Promise<void> => {
    try {
      const response = await productsFacade.createProduct(data);

      if (response.error) {
        notify(response.message, "error");
        return;
      }

      methods.reset(defaultValues);
      notify(response.message, "success");
      router.push("/products");
    } catch {
      notify("Failed to create product.", "error");
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <BackButton />

      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
          Add New Product
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Fill in the product details below to add a new product.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="flex flex-col"
          >
            <div className="border-b border-gray-100 px-6 py-5 sm:px-8">
              <h2 className="text-base font-semibold text-gray-900">
                Product Information
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Enter the basic information about your product
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-5 px-6 py-6 sm:grid-cols-2 sm:px-8">
              {createProductFields.map((field) => (
                <div key={field.name}>
                  <DynamicInput {...field} />
                </div>
              ))}
            </div>

            <div className="px-6 py-5 sm:px-8">
              <div className="flex flex-col gap-3">
                <h2 className="text-sm font-semibold text-gray-900">
                  Product Image
                </h2>

                <div className="w-full max-w-sm">
                  <Controller
                    name="thumbnail"
                    control={methods.control}
                    render={({ field }) => (
                      <FileUpload onChange={field.onChange} />
                    )}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3  py-5 sm:flex-row sm:justify-end sm:px-8">
              <button
                type="button"
                onClick={() => router.push("/products")}
                className="h-11 rounded-xl border border-gray-300 bg-white px-6 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={methods.formState.isSubmitting}
                className="h-11 min-w-36 rounded-xl bg-blue-600 px-6 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {methods.formState.isSubmitting ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}
