import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const files = z.enum(['leadhub', 'glance', 'bloom', 'lateralquiz', 'svc', 'yayoi', 'kotoba']);

/** 作品詳細の原稿。1件につき1ファイル。名前・一言・色・主な技術は data.ts にある */
export const collections = {
  works: defineCollection({
    loader: glob({ base: './src/content/works', pattern: '*.md' }),
    schema: z.object({
      /** 検索結果などに出す説明 */
      description: z.string(),
      links: z.array(z.object({ name: z.string(), url: z.url() })).min(1),
      /** 大きく見せる画面（src/assets/works）。Shiftシリーズは4枚を並べるので書かない */
      image: files.optional(),
      /** 最初の区画の見出し。本文は Markdown の本文に書く */
      intro: z.enum(['どんなサービスか', 'つくったきっかけ', '試したかったこと']),
      /** つくったもの。最初の区画が「どんなサービスか」のときは書かない */
      built: z.string().optional(),
      /** 大きく見せる数字。あるものだけ。text には、いつの数字か、何が分かったかを書く */
      results: z.object({
        title: z.enum(['月間PV', 'データの規模', '測った結果', '試して分かったこと']),
        items: z.array(z.object({ name: z.string(), age: z.string().optional(), value: z.string(), unit: z.string(), text: z.string() })).min(2).max(3),
        note: z.string().optional(),
        table: z.object({ caption: z.string(), head: z.array(z.string()).length(3), rows: z.array(z.array(z.string()).length(3)) }).optional(),
      }).optional(),
      pointsTitle: z.enum(['サービスのポイント', 'ポイント']),
      points: z.array(z.object({ title: z.string(), text: z.string() })).min(3).max(4),
      /** 工程の流れ。仕組みの図と内容が重なる作品には書かない */
      flow: z.array(z.object({ name: z.string(), text: z.string() })).optional(),
      tech: z.array(z.object({ name: z.string(), use: z.string() })),
      /** 本人のひとこと。書かなければ欄ごと出ない */
      comment: z.string().optional(),
    }),
  }),
};
