import CategoryFeed from "@/app/components/Homepage/CategoryFeed";
import { getCategories, getNewsByCategoryId } from "@/lib/data";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const categories = await getCategories();
  const currentCategory = categories.find(cat => cat.category_id === id);
  
  return {
    title: `${currentCategory?.category_name || "Category"} | Dragon News`,
    description: `Browse the latest news in ${currentCategory?.category_name || "this category"} from Dragon News.`
  };
}

const NewsCategoryById = async ({ params }) => {
  const { id } = await params;
  const [categories, news] = await Promise.all([
    getCategories(),
    getNewsByCategoryId(id)
  ]);

  return <CategoryFeed news={news} categories={categories} id={id} />;
};

export default NewsCategoryById;
