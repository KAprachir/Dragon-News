const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getCategories() {
  try {
    const res = await fetch(`${API_URL}/categories`);
    if (!res.ok) throw new Error("Failed to fetch categories");
    const data = await res.json();
    return data.data.news_category;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export async function getNewsByCategoryId(category_Id) {
  try {
    const res = await fetch(`${API_URL}/category/${category_Id}`);
    if (!res.ok) throw new Error("Failed to fetch news by category");
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error(`Error fetching news for category ${category_Id}:`, error);
    return [];
  }
}

export async function getNewsById(news_Id) {
  try {
    const res = await fetch(`${API_URL}/${news_Id}`);
    if (!res.ok) throw new Error("Failed to fetch news details");
    const data = await res.json();
    return data.data[0] || null;
  } catch (error) {
    console.error(`Error fetching news ${news_Id}:`, error);
    return null;
  }
}
