import BoxModalLayout from "@/components/layout/modal/BoxModalLayout";

interface PropsInterface {
  modalIsOpen: boolean;
  onClose: () => void;
}
const CommentsApproveModal = ({ modalIsOpen, onClose }: PropsInterface) => {
  return (
    <BoxModalLayout isOpen={modalIsOpen} onClose={onClose}>
      <h3 className="font-normal text-md leading-[98%] text-text-black pb-7.5">
        Your comments and questions will be recorded on the site after being
        reviewed by experts.
      </h3>
    </BoxModalLayout>
  );
};

export default CommentsApproveModal;
