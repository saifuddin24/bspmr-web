import { defineStore } from 'pinia';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { D as ref } from '../_/vue.mjs';

// app/stores/article.ts
var useArticleStore = defineStore("article", () => {
	const articles = ref([]);
	const article = ref(null);
	const loading = ref(false);
	const error = ref(null);
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const fetchAllArticles = async () => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClient.get("/all-articles");
			const incoming = response?.data?.articles ?? response?.data?.data ?? response?.data ?? [];
			articles.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
			return articles.value;
		} catch (err) {
			error.value = err.message;
			articles.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchPublishedArticles = async (limit = null) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get("/published-articles", { params: { limit } });
			const incoming = response?.data?.articles ?? response?.data?.data ?? response?.data ?? [];
			articles.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
			return articles.value;
		} catch (err) {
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
			const incoming = response?.data?.articles ?? response?.data?.data ?? response?.data ?? [];
			articles.value = Array.isArray(incoming) ? JSON.parse(JSON.stringify(incoming)) : [];
		} catch (err) {
			error.value = err.message;
			articles.value = [];
		} finally {
			loading.value = false;
		}
	};
	const fetchArticle = async (id) => {
		loading.value = true;
		error.value = null;
		try {
			const response = await $apiClientPub.get(`/articles/${id}`);
			article.value = response.data || null;
		} catch (err) {
			error.value = err.message;
			article.value = null;
		} finally {
			loading.value = false;
		}
	};
	const createArticle = async (articleData) => {
		loading.value = true;
		error.value = null;
		try {
			const formData = new FormData();
			formData.append("title", articleData.title);
			if (articleData.description) formData.append("description", articleData.description);
			if (articleData.tags && Array.isArray(articleData.tags)) articleData.tags.forEach((tag) => {
				formData.append("tags[]", tag);
			});
			if (articleData.file) formData.append("file", articleData.file);
			await $apiClient.post("/articles", formData, { headers: { "Content-Type": "multipart/form-data" } });
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateArticle = async (id, articleData) => {
		loading.value = true;
		error.value = null;
		try {
			await $apiClient.put(`/articles/${id}`, articleData, { headers: { "Content-Type": "application/json" } });
			await fetchArticle(id);
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const uploadArticleFile = async (articleId, file) => {
		loading.value = true;
		error.value = null;
		try {
			const formData = new FormData();
			formData.append("file", file);
			formData.append("article_id", articleId.toString());
			const response = await $apiClient.post("/articles/upload", formData, { headers: { "Content-Type": "multipart/form-data" } });
			const articleIndex = articles.value.findIndex((a) => a.id === articleId);
			if (articleIndex !== -1) articles.value[articleIndex] = {
				...articles.value[articleIndex],
				file: response.data.fileUrl
			};
			return response.data;
		} catch (err) {
			error.value = err.message;
			console.error("File upload failed:", err.message);
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const updateStatus = async (id, status, note) => {
		try {
			loading.value = true;
			error.value = null;
			const { data } = await $apiClient.put(`/articles/${id}/status`, {
				status,
				note
			});
			const updated = data.article;
			articles.value = articles.value.map((a) => a.id === id ? updated : a);
			if (article.value?.id === id) article.value = updated;
			return data;
		} catch (err) {
			error.value = err.message;
			throw err;
		} finally {
			loading.value = false;
		}
	};
	const deleteArticle = async (id) => {
		loading.value = true;
		error.value = null;
		try {
			await $apiClient.delete(`/articles/${id}`);
			await fetchAllArticles();
		} catch (err) {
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
		deleteArticle
	};
});

export { useArticleStore as u };
//# sourceMappingURL=article-MyIinfhn.mjs.map
