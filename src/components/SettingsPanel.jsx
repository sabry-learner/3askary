import { useState } from 'react'

export default function SettingsPanel({ settings, updateSettings }) {
  const [open, setOpen] = useState(false)

  const handleChange = (key) => (e) => {
    const value = e.target.type === 'number' ? Number(e.target.value) : e.target.value
    updateSettings({ [key]: value })
  }

  return (
    <section className="settings">
      <div className="settings__header" onClick={() => setOpen((v) => !v)}>
        <h2 className="settings__title">
          ⚙️ تعديل إعدادات المشاريع
        </h2>
        <button
          className="settings__toggle"
          type="button"
          aria-label={open ? 'إغلاق' : 'فتح'}
        >
          {open ? '−' : '+'}
        </button>
      </div>

      {open && (
        <div className="settings__body">
          <div className="settings__hint">
            تقدر تعدل عدد أيام الخدمة والإجازة في الدورة، وتاريخ رجوعك من الإجازة، وتاريخ نهاية الخدمة.
            التغييرات بتتحفظ تلقائيًا على جهازك.
          </div>

          <div className="settings__row">
            <div className="field">
              <label htmlFor="dutyDays">أيام الخدمة في الدورة</label>
              <input
                id="dutyDays"
                type="number"
                min={1}
                max={60}
                value={settings.dutyDays}
                onChange={handleChange('dutyDays')}
              />
            </div>
            <div className="field">
              <label htmlFor="leaveDays">أيام الإجازة في الدورة</label>
              <input
                id="leaveDays"
                type="number"
                min={1}
                max={30}
                value={settings.leaveDays}
                onChange={handleChange('leaveDays')}
              />
            </div>
          </div>

          <div className="settings__row">
            <div className="field">
              <label htmlFor="returnDate">تاريخ الرجوع من الإجازة</label>
              <input
                id="returnDate"
                type="date"
                value={settings.returnDate}
                onChange={handleChange('returnDate')}
              />
            </div>
            <div className="field">
              <label htmlFor="serviceEnd">تاريخ نهاية الخدمة</label>
              <input
                id="serviceEnd"
                type="date"
                value={settings.serviceEnd}
                onChange={handleChange('serviceEnd')}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="serviceStart">تاريخ بداية الخدمة (للمرجع)</label>
            <input
              id="serviceStart"
              type="date"
              value={settings.serviceStart}
              onChange={handleChange('serviceStart')}
            />
          </div>
        </div>
      )}
    </section>
  )
}
