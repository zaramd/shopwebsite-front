interface Props {
  params: Promise<{ slug: string }>;
}

const ProductPage = async ({ params }: Props) => {
  const { slug } = await params;
  return (
    <div className="flex">
      ProductPage
      <span className=""> </span>
    </div>
  );
};

export default ProductPage;
