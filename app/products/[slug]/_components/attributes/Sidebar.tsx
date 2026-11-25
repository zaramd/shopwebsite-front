import { getSidebarsApi } from "@/services/api/product/ProductApi";
import SidebarCard from "./SidebarCard";

interface PropsInterface {
  productId: number;
}
const Sidebar = async ({ productId }: PropsInterface) => {
  const sidebars = await getSidebarsApi(productId);

  return sidebars.map((sidebar) => (
    <SidebarCard key={sidebar.id} sidebar={sidebar} />
  ));
};

export default Sidebar;
