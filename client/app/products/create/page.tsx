"use client";

import { useRouter } from "next/navigation";
import { Controller, FormProvider, useForm } from "react-hook-form";

import {
  createProductFields,
  defaultValues,
} from "@/features/products/constants/createProductFields";
import productsFacade from "@/features/products/facade/product.facade";
import { ProductRequest } from "@/features/products/types/request";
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
    const response = await productsFacade.createProduct(data);

    console.log(data, "data")

    if (response.error) {
      notify(response.message, "error");
      return;
    }

    methods.reset();
    notify(response.message, "success");
    router.push("/products");
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <BackButton />

      <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
        Add New Product
      </h1>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {createProductFields.map((field) => (
                <div key={field.name}>
                  <DynamicInput {...field} />
                </div>
              ))}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Product Image
              </label>

              <Controller
                name="thumbnail"
                control={methods.control}
                render={({ field }) => (
                  <FileUpload onChange={field.onChange} />
                )}
              />
            </div>

            <div className="flex justify-end pt-5">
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