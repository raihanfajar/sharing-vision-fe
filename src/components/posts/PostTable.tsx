"use client";

import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Post } from "@/src/types/post";
import { useDeletePost } from "@/src/hooks/usePosts";
import { Pencil, Trash2 } from "lucide-react";

interface PostTableProps {
  posts: Post[];
  isLoading?: boolean;
}

export default function PostTable({ posts, isLoading }: PostTableProps) {
  const router = useRouter();
  const { mutate: deletePost, isPending: isDeleting } = useDeletePost();

  if (isLoading) {
    return (
      <div className="space-y-3 p-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex gap-4 items-center">
            <Skeleton className="h-5 flex-1" />
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-8 w-20" />
          </div>
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
          <span className="text-xl">📭</span>
        </div>
        <p className="text-sm font-medium">No articles found</p>
        <p className="text-xs mt-1">Articles in this tab will appear here.</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[55%]">Title</TableHead>
          <TableHead>Category</TableHead>
          <TableHead className="text-right pr-4">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {posts.map((post) => (
          <TableRow key={post.id} className="group">
            <TableCell className="font-medium max-w-xs">
              <span className="line-clamp-1">{post.title}</span>
            </TableCell>
            <TableCell>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                {post.category}
              </span>
            </TableCell>
            <TableCell className="text-right pr-4">
              <div className="flex items-center justify-end gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 transition-opacity"
                  onClick={() => router.push(`/posts/${post.id}/edit`)}
                  title="Edit post"
                >
                  <Pencil size={15} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={() => deletePost(post.id)}
                  disabled={isDeleting}
                  title="Move to trash"
                >
                  <Trash2 size={15} />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
