import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 / PATH NOT FOUND</p>
      <h1>这条路径还没有项目。</h1>
      <Link className="button button--primary" href="/">
        返回能力地图
      </Link>
    </main>
  );
}
