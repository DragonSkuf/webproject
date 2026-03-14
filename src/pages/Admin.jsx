import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { supabase } from '../lib/supabase.js'
import Header from '../components/Header/Header.jsx'
import Modal from '../components/Modal/Modal.jsx'
import './Admin.css'

/* ─── helpers ─── */
const emptyTariff = { name: '', price: '', devices_limit: '', speed_limit: '', data_count: '' }
const emptyServer = { country: '', city: '', ip_address: '', load: 0, is_active: true }

export default function Admin() {
  const { t } = useLanguage()
  const [tab, setTab] = useState('users')

  /* users */
  const [users, setUsers] = useState([])
  const [usersLoading, setUsersLoading] = useState(false)
  const [userModal, setUserModal] = useState(null) // null | user obj
  const [userForm, setUserForm] = useState({ login: '' })

  /* tariffs */
  const [tariffs, setTariffs] = useState([])
  const [tariffsLoading, setTariffsLoading] = useState(false)
  const [tariffModal, setTariffModal] = useState(null) // null | 'create' | tariff obj
  const [tariffForm, setTariffForm] = useState(emptyTariff)

  /* servers */
  const [servers, setServers] = useState([])
  const [serversLoading, setServersLoading] = useState(false)
  const [serverModal, setServerModal] = useState(null)
  const [serverForm, setServerForm] = useState(emptyServer)

  /* confirm delete */
  const [deleteTarget, setDeleteTarget] = useState(null) // {table, id}

  /* load data on tab change */
  useEffect(() => {
    if (tab === 'users') loadUsers()
    if (tab === 'tariffs') loadTariffs()
    if (tab === 'servers') loadServers()
  }, [tab])

  const loadUsers = async () => {
    setUsersLoading(true)
    const { data } = await supabase.from('users').select('*, roles(name)').order('id')
    setUsers(data || [])
    setUsersLoading(false)
  }

  const loadTariffs = async () => {
    setTariffsLoading(true)
    const { data } = await supabase.from('tariffs').select('*').order('price')
    setTariffs(data || [])
    setTariffsLoading(false)
  }

  const loadServers = async () => {
    setServersLoading(true)
    const { data } = await supabase.from('servers').select('*').order('country')
    setServers(data || [])
    setServersLoading(false)
  }

  /* ─── TARIFF CRUD ─── */
  const openCreateTariff = () => { setTariffForm(emptyTariff); setTariffModal('create') }
  const openEditTariff = (t) => { setTariffForm({ ...t }); setTariffModal(t) }

  const saveTariff = async (e) => {
    e.preventDefault()
    const payload = {
      name: tariffForm.name,
      price: parseFloat(tariffForm.price),
      devices_limit: parseInt(tariffForm.devices_limit),
      speed_limit: tariffForm.speed_limit,
      data_count: tariffForm.data_count,
    }
    if (tariffModal === 'create') {
      await supabase.from('tariffs').insert(payload)
    } else {
      await supabase.from('tariffs').update(payload).eq('id', tariffModal.id)
    }
    setTariffModal(null)
    loadTariffs()
  }

  /* ─── USER CRUD ─── */
  const openEditUser = (u) => { setUserForm({ login: u.login || '' }); setUserModal(u) }

  const saveUser = async (e) => {
    e.preventDefault()
    await supabase.from('users').update({ login: userForm.login }).eq('id', userModal.id)
    setUserModal(null)
    loadUsers()
  }

  /* ─── SERVER CRUD ─── */
  const openCreateServer = () => { setServerForm(emptyServer); setServerModal('create') }
  const openEditServer = (s) => { setServerForm({ ...s }); setServerModal(s) }

  const saveServer = async (e) => {
    e.preventDefault()
    const payload = {
      country: serverForm.country,
      city: serverForm.city,
      ip_address: serverForm.ip_address,
      load: parseInt(serverForm.load),
      is_active: serverForm.is_active,
    }
    if (serverModal === 'create') {
      await supabase.from('servers').insert(payload)
    } else {
      await supabase.from('servers').update(payload).eq('id', serverModal.id)
    }
    setServerModal(null)
    loadServers()
  }

  /* ─── DELETE ─── */
  const confirmDelete = (table, id) => setDeleteTarget({ table, id })
  const handleDelete = async () => {
    await supabase.from(deleteTarget.table).delete().eq('id', deleteTarget.id)
    setDeleteTarget(null)
    if (deleteTarget.table === 'tariffs') loadTariffs()
    if (deleteTarget.table === 'servers') loadServers()
    if (deleteTarget.table === 'users') loadUsers()
  }


  return (
    <div className="adminPage">
      <Header />

      <div className="adminWrap container">
        {/* Sidebar tabs */}
        <aside className="adminSidebar">
          <h2 className="adminSidebarTitle">{t('admin.title')}</h2>
          {['users', 'tariffs', 'servers'].map(key => (
            <button
              key={key}
              className={`adminSidebarLink ${tab === key ? 'adminSidebarLinkActive' : ''}`}
              onClick={() => setTab(key)}
            >
              {t(`admin.${key}`)}
            </button>
          ))}
        </aside>

        {/* Content */}
        <main className="adminMain">

          {/* ── USERS ── */}
          {tab === 'users' && (
            <div className="adminSection">
              <div className="adminSectionHead">
                <h3 className="adminSectionTitle">{t('admin.users')}</h3>
              </div>
              {usersLoading ? <div className="adminSpinner" /> : (
                <div className="adminTableWrap">
                  <table className="adminTable">
                    <thead>
                      <tr>
                        <th>{t('admin.id')}</th>
                        <th>{t('admin.name')}</th>
                        <th>{t('admin.email')}</th>
                        <th>{t('admin.role')}</th>
                        <th>{t('admin.actions')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(u => (
                        <tr key={u.id}>
                          <td className="adminTdMuted">{String(u.id).slice(0, 8)}…</td>
                          <td>{u.login}</td>
                          <td>{u.email}</td>
                          <td>{u.roles?.name || 'user'}</td>
                          <td className="adminTdActions">
                            <button className="adminBtnOutlineSm" onClick={() => openEditUser(u)}>
                              {t('admin.edit')}
                            </button>
                            <button className="adminBtnDangerSm" onClick={() => confirmDelete('users', u.id)}>
                              {t('admin.delete')}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* ── TARIFFS ── */}
          {tab === 'tariffs' && (
            <div className="adminSection">
              <div className="adminSectionHead">
                <h3 className="adminSectionTitle">{t('admin.tariffs')}</h3>
              </div>
              {tariffsLoading ? <div className="adminSpinner" /> : (
                <div className="adminTableWrap">
                  <table className="adminTable">
                    <thead>
                      <tr>
                        <th>{t('admin.name')}</th>
                        <th>{t('admin.price')}</th>
                        <th>{t('admin.devices')}</th>
                        <th>{t('admin.speed')}</th>
                        <th>{t('admin.actions')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tariffs.map(tariff => (
                        <tr key={tariff.id}>
                          <td>{tariff.name}</td>
                          <td>{tariff.price}</td>
                          <td>{tariff.devices_limit}</td>
                          <td>{tariff.speed_limit}</td>
                          <td className="adminTdActions">
                            <button className="adminBtnOutlineSm" onClick={() => openEditTariff(tariff)}>
                              {t('admin.edit')}
                            </button>
                            <button className="adminBtnDangerSm" onClick={() => confirmDelete('tariffs', tariff.id)}>
                              {t('admin.delete')}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <div className="adminAddRow">
                <button className="adminBtnPrimary" onClick={openCreateTariff}>{t('admin.add_tariff')}</button>
              </div>
            </div>
          )}

          {/* ── SERVERS ── */}
          {tab === 'servers' && (
            <div className="adminSection">
              <div className="adminSectionHead">
                <h3 className="adminSectionTitle">{t('admin.servers')}</h3>
              </div>
              {serversLoading ? <div className="adminSpinner" /> : (
                <div className="adminTableWrap">
                  <table className="adminTable">
                    <thead>
                      <tr>
                        <th>{t('admin.country')}</th>
                        <th>{t('admin.city')}</th>
                        <th>{t('admin.ip')}</th>
                        <th>{t('admin.load')}</th>
                        <th>{t('admin.active')}</th>
                        <th>{t('admin.actions')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {servers.map(s => (
                        <tr key={s.id}>
                          <td>{s.country}</td>
                          <td>{s.city}</td>
                          <td className="adminTdMono">{s.ip_address}</td>
                          <td>
                            <div className="adminLoadBar">
                              <div className="adminLoadFill" style={{ width: `${s.load}%`, background: s.load > 80 ? 'var(--color-danger)' : s.load > 50 ? 'var(--color-warning)' : 'var(--color-success)' }} />
                            </div>
                            <span className="adminLoadText">{s.load}%</span>
                          </td>
                          <td>
                            <span className={`adminBadge ${s.is_active ? 'adminBadgeActive' : 'adminBadgeInactive'}`}>
                              {s.is_active ? '●' : '○'}
                            </span>
                          </td>
                          <td className="adminTdActions">
                            <button className="adminBtnOutlineSm" onClick={() => openEditServer(s)}>{t('admin.edit')}</button>
                            <button className="adminBtnDangerSm" onClick={() => confirmDelete('servers', s.id)}>{t('admin.delete')}</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <div className="adminAddRow">
                <button className="adminBtnPrimary" onClick={openCreateServer}>{t('admin.add_server')}</button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* User edit modal */}
      {userModal && (
        <Modal title={t('admin.edit_user')} onClose={() => setUserModal(null)}>
          <form className="adminForm" onSubmit={saveUser}>
            <div className="adminField">
              <label className="adminLabel">{t('admin.email')}</label>
              <div className="adminInputReadonly">{userModal?.email}</div>
            </div>
            <div className="adminField">
              <label className="adminLabel">{t('admin.name')}</label>
              <input className="adminInput" value={userForm.login} onChange={e => setUserForm(f => ({ ...f, login: e.target.value }))} required />
            </div>
            <div className="adminFormActions">
              <button className="adminBtnPrimary" type="submit">{t('admin.save')}</button>
              <button className="adminBtnOutline" type="button" onClick={() => setUserModal(null)}>{t('admin.cancel')}</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Tariff modal */}
      {tariffModal && (
        <Modal title={tariffModal === 'create' ? t('admin.add_tariff') : t('admin.edit')} onClose={() => setTariffModal(null)}>
          <form className="adminForm" onSubmit={saveTariff}>
            {[['name', t('admin.name')], ['price', t('admin.price')], ['devices_limit', t('admin.devices')], ['speed_limit', t('admin.speed')], ['data_count', 'Data']].map(([field, label]) => (
              <div className="adminField" key={field}>
                <label className="adminLabel">{label}</label>
                <input className="adminInput" value={tariffForm[field]} onChange={e => setTariffForm(f => ({ ...f, [field]: e.target.value }))} required />
              </div>
            ))}
            <div className="adminFormActions">
              <button className="adminBtnPrimary" type="submit">{t('admin.save')}</button>
              <button className="adminBtnOutline" type="button" onClick={() => setTariffModal(null)}>{t('admin.cancel')}</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Server modal */}
      {serverModal && (
        <Modal title={serverModal === 'create' ? t('admin.add_server') : t('admin.edit')} onClose={() => setServerModal(null)}>
          <form className="adminForm" onSubmit={saveServer}>
            {[['country', t('admin.country')], ['city', t('admin.city')], ['ip_address', t('admin.ip')], ['load', t('admin.load')]].map(([field, label]) => (
              <div className="adminField" key={field}>
                <label className="adminLabel">{label}</label>
                <input className="adminInput" type={field === 'load' ? 'number' : 'text'} min={0} max={100} value={serverForm[field]} onChange={e => setServerForm(f => ({ ...f, [field]: e.target.value }))} required />
              </div>
            ))}
            <div className="adminField">
              <label className="adminLabel">{t('admin.active')}</label>
              <input type="checkbox" checked={serverForm.is_active} onChange={e => setServerForm(f => ({ ...f, is_active: e.target.checked }))} />
            </div>
            <div className="adminFormActions">
              <button className="adminBtnPrimary" type="submit">{t('admin.save')}</button>
              <button className="adminBtnOutline" type="button" onClick={() => setServerModal(null)}>{t('admin.cancel')}</button>
            </div>
          </form>
        </Modal>
      )}

      {/* Delete confirm */}
      {deleteTarget && (
        <Modal title={t('admin.confirm_delete')} onClose={() => setDeleteTarget(null)}>
          <div className="modalConfirmActions">
            <button className="dashboardBtnDanger" onClick={handleDelete}>{t('dashboard.confirm')}</button>
            <button className="adminBtnOutline" onClick={() => setDeleteTarget(null)}>{t('admin.cancel')}</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
