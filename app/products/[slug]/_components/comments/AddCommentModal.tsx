import BoxModalLayout from "@/components/layout/modal/BoxModalLayout";

interface PropsInterface {
  modalIsOpen: boolean;
  onClose: () => void;
  onSubmited: () => void;
}

const AddCommentModal = ({
  modalIsOpen,
  onClose,
  onSubmited,
}: PropsInterface) => {
  return (
    <BoxModalLayout isOpen={modalIsOpen} onClose={onClose}>
      <div className="w-[929px]"></div>
    </BoxModalLayout>
  );
};

export default AddCommentModal;
