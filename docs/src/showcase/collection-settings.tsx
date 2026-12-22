import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from 'blackwork'
import { ArrowUpRight, Bookmark } from 'lucide-react'
import { useId, useState } from 'react'

export const CollectionSettings = ({
  zh,
  saved,
}: {
  zh: boolean
  saved: boolean
}) => {
  const id = useId()
  const [collection, setCollection] = useState(
    zh ? '设计灵感' : 'Design inspiration',
  )
  const [draft, setDraft] = useState(collection)
  return (
    <section
      className="flex flex-1 flex-col rounded-2xl border border-border bg-card p-6"
      aria-labelledby={`${id}-saved`}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id={`${id}-saved`} className="text-base font-semibold">
          {collection}
        </h2>
        <Bookmark className="size-4 text-muted-foreground" aria-hidden="true" />
      </div>
      <div
        className="my-6 flex flex-1 items-center border-y border-border py-6"
        aria-live="polite"
      >
        <p className="text-sm/relaxed text-muted-foreground">
          {saved
            ? zh
              ? '已收藏「给内容一个安静的空间」。'
              : 'Saved “Give the story room to breathe.”'
            : zh
              ? '值得留住的灵感，从一篇文章开始。点击文章下方的收藏按钮，试试状态变化。'
              : 'A reading list starts with one story. Save the article to try the interaction.'}
        </p>
      </div>
      <Dialog
        onOpenChange={(open) => {
          if (open) setDraft(collection)
        }}
      >
        <DialogTrigger asChild>
          <Button variant="glass" className="w-full">
            {zh ? '管理收藏夹' : 'Manage collection'}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Button>
        </DialogTrigger>
        <DialogContent
          appearance="glass"
          closeLabel={zh ? '关闭' : 'Close'}
          className="max-w-[calc(100vw-2rem)] sm:max-w-lg"
        >
          <DialogHeader className="pr-12">
            <DialogTitle>
              {zh ? '收藏夹设置' : 'Collection settings'}
            </DialogTitle>
            <DialogDescription>
              {zh
                ? '为收藏夹换个名字，留住下一次想重读的内容。'
                : 'Choose a name for the stories worth returning to.'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 py-2">
            <Label htmlFor={`${id}-collection`}>
              {zh ? '收藏夹名称' : 'Collection name'}
            </Label>
            <Input
              id={`${id}-collection`}
              appearance="glass"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={40}
            />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="glass">{zh ? '取消' : 'Cancel'}</Button>
            </DialogClose>
            <DialogClose
              asChild
              disabled={!draft.trim()}
              onClick={() => setCollection(draft.trim())}
            >
              <Button variant="glass-primary">
                {zh ? '保存修改' : 'Save changes'}
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}
