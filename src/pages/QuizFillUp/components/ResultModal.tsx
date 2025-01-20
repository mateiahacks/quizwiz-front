import { ModalProps } from '@/types/components';
import Modal from 'react-modal';

const ResultModal: React.FC<ModalProps> = ({ isOpen, toggleIsOpen }) => {
  return (
    <Modal
      isOpen={isOpen}
      overlayClassName='modal-overlay'
      ariaHideApp={false}
      shouldCloseOnOverlayClick={true}
      className={'p-16 w-96 flex bg-white absolute-center'}
      onRequestClose={toggleIsOpen}
    >
      <p>Teest</p>
    </Modal>
  );
};

export default ResultModal;
