interface PropsInterface {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{}>;
}
export default async ({ params, searchParams }: PropsInterface) => {
  const { slug } = await params;
  const queries = await searchParams;

  return <div>category Page {slug}</div>;
};

