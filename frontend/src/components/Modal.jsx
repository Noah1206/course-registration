export default function Modal({ title, children, onClose, onOk, okText = '확인' }) {
  return (
    <div className="modal d-block modal-backdrop-custom" tabIndex="-1" onClick={onClose}>
      <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{title}</h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>
          <div className="modal-body">{children}</div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>취소</button>
            <button className="btn btn-dark" onClick={onOk}>{okText}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
