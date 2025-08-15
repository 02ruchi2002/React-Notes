import BlogDetailPage from "../Pages/BlogDetailPage";
import CreateBlogPage from "../Pages/CreateBlogPage";
import HomePage from "../Pages/HomePage";
import NotFoundPage from "../Pages/NotFoundPage";

export const Router = [
    {
        path: '/',
        component: "<HomePage/>"
    },
    {
        path: 'blog-detail/:id',
        component: "<BlogDetailPage/>"
    },
    {
        path: 'create-blog',
        component: "<CreateBlogPage/>"
    },
    {
        path: '*',
        component: "<NotFoundPage/>"
    },

]