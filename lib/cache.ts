// ISR cache revalidation helpers
import { revalidatePath } from "next/cache";

export function revalidateRecipes() {
  revalidatePath("/recipes");
}

export function revalidateArticles() {
  revalidatePath("/articles");
}
