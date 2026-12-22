import { defineStore } from "pinia";
import { ref } from "vue";
import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";

export const useArticleStore = defineStore("article", () => {
  const articles = ref<any[]>([]);
  const article = ref<any>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } = useNuxtApp();

  const fetchAllArticles = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get("/all-articles");
      const incoming =
        response?.data?.articles ??
        response?.data?.data ??
        response?.data ??
        [];
      if (process.dev && !Array.isArray(incoming)) {
        console.warn("[article] all articles payload not array", incoming);
      }
      articles.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
      return articles.value;
    } catch (err: any) {
      error.value = err.message;
      articles.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchPublishedArticles = async (limit: number | null = null) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get("/published-articles", {
        params: { limit },
      });
      const incoming =
        response?.data?.articles ??
        response?.data?.data ??
        response?.data ??
        [];
      if (process.dev && !Array.isArray(incoming)) {
        console.warn("[article] published payload not array", incoming);
      }
      articles.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
      return articles.value;
    } catch (err: any) {
      error.value = err.message;
      articles.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchMyArticles = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClient.get("/my-articles");
      const incoming =
        response?.data?.articles ??
        response?.data?.data ??
        response?.data ??
        [];
      if (process.dev && !Array.isArray(incoming)) {
        console.warn("[article] my payload not array", incoming);
      }
      articles.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
    } catch (err: any) {
      error.value = err.message;
      articles.value = [];
    } finally {
      loading.value = false;
    }
  };

  const fetchArticle = async (id: number) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await $apiClientPub.get(`/articles/${id}`);
      article.value = response.data || null;
    } catch (err: any) {
      error.value = err.message;
      article.value = null;
    } finally {
      loading.value = false;
    }
  };

  const createArticle = async (articleData: any) => {
    loading.value = true;
    error.value = null;

    try {
      const formData = new FormData();
      formData.append("title", articleData.title);
      if (articleData.description) {
        formData.append("description", articleData.description);
      }
      if (articleData.tags && Array.isArray(articleData.tags)) {
        articleData.tags.forEach((tag: string) => {
          formData.append("tags[]", tag);
        });
      }
      if (articleData.file) {
        formData.append("file", articleData.file);
      }

      await $apiClient.post("/articles", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateArticle = async (id: number, articleData: any) => {
    loading.value = true;
    error.value = null;
    try {
      await $apiClient.put(`/articles/${id}`, articleData, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      await fetchArticle(id); // Refresh the article after update
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const uploadArticleFile = async (articleId: number, file: File) => {
    loading.value = true;
    error.value = null;

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("article_id", articleId.toString());

      const response = await $apiClient.post("/articles/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      // Update the specific article in the articles array
      const articleIndex = articles.value.findIndex((a) => a.id === articleId);
      if (articleIndex !== -1) {
        articles.value[articleIndex] = {
          ...articles.value[articleIndex],
          file: response.data.fileUrl, // assuming your API returns the file URL
        };
      }
      return response.data;
    } catch (err: any) {
      error.value = err.message;
      console.error("File upload failed:", err.message);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateStatus = async (id: number, status: string, note?: string) => {
    try {
      loading.value = true;
      error.value = null;

      const { data } = await $apiClient.put(`/articles/${id}/status`, {
        status,
        note,
      });

      const updated = data.article;
      articles.value = articles.value.map((a) => (a.id === id ? updated : a));
      if (article.value?.id === id) article.value = updated;

      return data;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteArticle = async (id: number) => {
    loading.value = true;
    error.value = null;
    try {
      await $apiClient.delete(`/articles/${id}`);
      await fetchAllArticles();
    } catch (err: any) {
      error.value = err.response?.data || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    articles,
    article,
    loading,
    error,
    fetchAllArticles,
    fetchPublishedArticles,
    fetchMyArticles,
    fetchArticle,
    createArticle,
    updateArticle,
    uploadArticleFile,
    updateStatus,
    deleteArticle,
  };
});
