import { QRCodeCanvas } from 'qrcode.react';
import Button from '../Button';
import Modal from '../Modal';

export default function QRModal({ qrUrl, onClose, onDownload, onCopy }) {
  const modalCanvasId = 'profile-qr-modal';

  const handleDownload = () => {
    if (onDownload) onDownload(modalCanvasId);
  };

  return (
    <Modal isOpen onClose={onClose} title="Vehicle QR Code" centered>
      <div className="profile-qr-canvas-wrap">
        <div className="profile-qr-canvas-box">
          <QRCodeCanvas id={modalCanvasId} value={qrUrl} size={240} includeMargin />
        </div>
      </div>
      <div className="profile-qr-url-box profile-qr-url-box--spaced">
        <a href={qrUrl} target="_blank" rel="noopener noreferrer">
          {qrUrl}
        </a>
      </div>
      <div className="profile-qr-actions">
        <Button onClick={handleDownload}>
          Download
        </Button>
        <Button variant="secondary" onClick={onCopy}>
          Copy Link
        </Button>
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      </div>
    </Modal>
  );
}
