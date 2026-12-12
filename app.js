// Supabase Connection (Using your specific project keys)
const SUPABASE_URL = "https://sdyhgodgrmjbedunkima.supabase.co";
const SUPABASE_KEY = "sb_publishable_hnuFDa8QiCyq0ae2p_zEwg_tRGy9rRx";
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Grading system
function gradeInfo(pct){
  if (pct >= 90) return { label:'Excellent', emoji:'🏆', cls:'excellent' };
  if (pct >= 80) return { label:'Very Good', emoji:'⭐', cls:'verygood' };
  if (pct >= 70) return { label:'Good', emoji:'👍', cls:'good' };
  if (pct >= 60) return { label:'Satisfactory', emoji:'✅', cls:'satisfactory' };
  if (pct >= 50) return { label:'Pass', emoji:'⚠️', cls:'pass' };
  return { label:'Fail', emoji:'❌', cls:'fail' };
}

// Security check: Is the student approved?
async function requireApproved(){
  const { data:{ user } } = await supabase.auth.getUser();
  if (!user) { location.href = 'index.html'; return null; }
  
  const { data: prof } = await supabase.from('profiles').select('*').eq('id', user.id).single();
  
  if (!prof || prof.status !== 'approved') {
    alert('Your account is pending admin approval.');
    await supabase.auth.signOut();
    location.href = 'index.html';
    return null;
  }
  return prof;
}

// Security check: Is the user an admin?
async function requireAdmin(){
  const prof = await requireApproved();
  if (prof && prof.role !== 'admin') { 
    alert("Access Denied: Admins only.");
    location.href='dashboard.html'; 
    return null; 
  }
  return prof;
}
