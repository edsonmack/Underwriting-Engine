const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1'

export async function apiGet(path) {
  const response = await fetch(`${API_BASE_URL}${path}`)
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }
  return response.json()
}

export async function apiPatch(path, body) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }
  return response.json()
}

export async function apiPost(path, body) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }
  return response.json()
}

export function mapTaskFromApi(task) {
  return {
    id: task.id,
    riskNote: task.risk_note,
    insured: task.insured,
    taclNo: task.tacl_no || '-',
    product: task.product,
    underwriter: task.underwriter || '-',
    status: task.status,
    priority: task.priority,
    age: task.age,
    due: task.due,
    slaPercent: task.sla_percent,
    vehicleReg: task.vehicle_reg || '-',
    coverType: task.cover_type || '-',
    coverStart: task.cover_start || '-',
    coverEnd: task.cover_end || '-',
    company: task.company || '-',
    proposalNo: task.proposal_no || '-',
    systemId: task.system_id || '-',
    collectionId: task.collection_id || '-',
    policyNo: task.policy_no || '-',
    premium: task.premium || '-',
    sumInsured: task.sum_insured || '-',
    audit: task.audit || [],
  }
}
