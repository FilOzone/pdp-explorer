import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import { Button } from "./button";
import { Input } from "./input";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showPageJump?: boolean;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  showPageJump = true,
}) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const visiblePages = pages.filter((page) => {
    if (page === 1 || page === totalPages) return true;
    if (page >= currentPage - 1 && page <= currentPage + 1) return true;
    return false;
  });

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
      <Button variant="outline" size="sm" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {visiblePages.map((page, index) => {
        // Add ellipsis
        if (index > 0 && page - visiblePages[index - 1] > 1) {
          return (
            <React.Fragment key={`ellipsis-${page}`}>
              <span className="px-2">...</span>
              <Button
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => onPageChange(page)}
              >
                {page}
              </Button>
            </React.Fragment>
          );
        }

        return (
          <Button
            key={page}
            variant={currentPage === page ? "default" : "outline"}
            size="sm"
            onClick={() => onPageChange(page)}
          >
            {page}
          </Button>
        );
      })}

      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      {showPageJump && totalPages > 1 && (
        <form
          className="flex items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            const page = Number(new FormData(event.currentTarget).get("page"));
            onPageChange(page);
            event.currentTarget.reset();
          }}
        >
          <label className="flex items-center gap-2 text-sm">
            Page
            <Input
              className="w-20"
              type="number"
              name="page"
              min={1}
              max={totalPages}
              placeholder={String(currentPage)}
              required
            />
          </label>
          <Button variant="outline" size="sm" type="submit">
            Go
          </Button>
        </form>
      )}
    </div>
  );
};
