import React, { useMemo, useState } from 'react';
import { ClipboardCheck, FilePlus2, Search, ShieldAlert, UserRound, Clock3 } from 'lucide-react';
import { Badge } from './DataTable.jsx';
import './ComplaintInbox.css';

const statusTone = { Received: 'received', 'Under Investigation': 'investigating', Resolved: 'resolved' };

export default function ComplaintInbox({ complaints, analysts, onAssign, onStatus, onAddAction, onNotify }) {
  const [query, setQuery] = useState('');
  const [actionDrafts, setActionDrafts] = useState({});
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState({});
  const activeComplaints = complaints.filter((item) => item.status !== 'Resolved');
  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return activeComplaints.filter((item) => !term || [item.reference, item.name, item.email, item.type, item.description].some((value) => String(value || '').toLowerCase().includes(term)));
  }, [activeComplaints, query]);
  const announce = (message) => { setNotice(message); onNotify?.(message); };
  const runUpdate = async (key, operation) => {
    setBusy((old) => ({ ...old, [key]: true }));
    try { await operation(); }
    catch (error) { announce(error.message || 'The change could not be saved.'); }
    finally { setBusy((old) => ({ ...old, [key]: false })); }
  };

  return <section className="complaint-inbox">
    <div className="inbox-heading"><div><div className="eyebrow">PUBLIC REPORTING INBOX</div><h2>New complaints</h2><p>Review, assign, and record progress for reports submitted through the Client Portal.</p></div><span className="inbox-count"><b>{activeComplaints.filter((item) => item.status === 'Received').length}</b> OPEN</span></div>
    <div className="inbox-notice"><ShieldAlert size={15}/> Assignments, investigation status, response actions, and activity are recorded with the related case.</div>
    <div className="inbox-search"><Search size={16}/><input aria-label="Search complaints" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search reference, reporter, or incident type"/></div>
    {notice && <p className="inbox-success" role="status">{notice}</p>}
    {!visible.length ? <div className="inbox-empty"><ClipboardCheck size={27}/><h3>{activeComplaints.length ? 'No matching complaints' : 'No open complaints'}</h3><p>{activeComplaints.length ? 'Try another search term.' : 'New Client Portal reports will appear here. Resolved cases are removed from this queue.'}</p></div> : <div className="inbox-list">{visible.map((complaint) => {
      const history = complaint.updates || [];
      const currentAnalyst = analysts.find((analyst) => analyst.analyst_id === Number(complaint.assignedAnalyst));
      return <article className="incoming-complaint" key={complaint.reference}>
        <div className="incoming-top"><div><small>COMPLAINT REFERENCE</small><h3>{complaint.reference}</h3></div><Badge tone={statusTone[complaint.status] || 'neutral'}>{complaint.status}</Badge></div>
        <div className="incoming-summary"><div><b>{complaint.name}</b><a href={`mailto:${encodeURIComponent(complaint.email)}`}>{complaint.email}</a></div><span>{complaint.type}</span><time>{complaint.date}</time></div>
        <p className="incoming-description">{complaint.description}</p>
        <div className="incoming-meta">{complaint.phone && <span>Phone <b>{complaint.phone}</b></span>}{complaint.loss > 0 && <span>Reported loss <b>{complaint.loss.toLocaleString()}</b></span>}{complaint.evidenceName && <span>Evidence selected <b>{complaint.evidenceName}</b></span>}</div>
        <div className="incoming-controls"><label><UserRound size={14}/> Assign to<select aria-label={`Assign ${complaint.reference}`} value={complaint.assignedAnalyst || ''} disabled={busy[`${complaint.reference}-assignment`]} onChange={(event) => { const nextId = Number(event.target.value); if (!nextId || nextId === Number(complaint.assignedAnalyst)) return; const nextAnalyst = analysts.find((analyst) => analyst.analyst_id === nextId); runUpdate(`${complaint.reference}-assignment`, async () => { const message = await onAssign(complaint, nextId, nextAnalyst?.analyst_name, currentAnalyst?.analyst_name); announce(message || `${currentAnalyst ? 'Reassigned' : 'Assigned'} ${complaint.reference} to ${nextAnalyst?.analyst_name || 'the selected analyst'}.`); }); }}><option value="">Choose investigator</option>{analysts.map((analyst) => <option key={analyst.analyst_id} value={analyst.analyst_id}>{analyst.analyst_name}</option>)}</select></label>
          <label className="complaint-status-control">Case status<select aria-label={`Set status for ${complaint.reference}`} value={complaint.status} disabled={busy[`${complaint.reference}-status`]} onChange={(event) => { const next = event.target.value; if (next !== 'Received' && !complaint.assignedAnalyst) { announce('Assign an investigator before starting or resolving this complaint.'); return; } runUpdate(`${complaint.reference}-status`, async () => { await onStatus(complaint, next); announce(next === 'Resolved' ? `${complaint.reference} resolved and removed from the open complaints queue.` : `Status updated for ${complaint.reference}.`); }); }}><option>Received</option><option>Under Investigation</option><option>Resolved</option></select></label>
        </div>
        {complaint.status === 'Under Investigation' && <form className="incoming-action-form" onSubmit={(event) => { event.preventDefault(); const text = actionDrafts[complaint.reference]?.trim(); if (!text) return; runUpdate(`${complaint.reference}-action`, async () => { await onAddAction(complaint, text); setActionDrafts((old) => ({ ...old, [complaint.reference]: '' })); announce(`Response action added to ${complaint.reference}.`); }); }}><FilePlus2 size={15}/><input aria-label={`Add response action for ${complaint.reference}`} value={actionDrafts[complaint.reference] || ''} onChange={(event) => setActionDrafts((old) => ({ ...old, [complaint.reference]: event.target.value }))} placeholder="Record a response action"/><button className="text-button" type="submit" disabled={busy[`${complaint.reference}-action`]}>Add action</button></form>}
        {history.length > 0 && <div className="incoming-history"><h4><Clock3 size={14}/> Case activity</h4><ol>{[...history].reverse().map((update, index) => <li key={`${update.date}-${index}`}><time>{update.date}</time><span>{update.description}</span></li>)}</ol></div>}
      </article>;
    })}</div>}
  </section>;
}
