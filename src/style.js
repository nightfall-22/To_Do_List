
export const styles = {
  container: { maxWidth: '400px', margin: '40px auto', padding: '20px', borderRadius: '15px', backgroundColor: '#ffffff', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', fontFamily: 'system-ui, sans-serif' },
  title: { textAlign: 'center', color: '#2d3436', marginBottom: '20px' },
  taskForm: { display: 'flex', gap: '10px', marginBottom: '20px' },
  input: { flex: 1, padding: '10px', borderRadius: '8px', border: '2px solid #dfe6e9', outline: 'none' },
  addBtn: { backgroundColor: '#0984e3', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '8px', cursor: 'pointer' },
  filters: { display: 'flex', gap: '5px', marginBottom: '20px' },
  filterBtn: { flex: 1, padding: '8px', border: 'none', borderRadius: '5px', cursor: 'pointer', backgroundColor: '#f1f2f6', fontSize: '0.8rem' },
  activeFilter: { backgroundColor: '#2d3436', color: 'white' },
  taskItem: { display: 'flex', justifyContent: 'space-between', align_items: 'center', padding: '12px', borderBottom: '1px solid #f1f2f6' },
  taskText: { cursor: 'pointer', flex: 1, transition: '0.3s' },
  completedText: { textDecoration: 'line-through', color: '#b2bec3' },
  deleteBtn: { backgroundColor: '#ff7675', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', fontSize: '0.7rem' },
  counter: { textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: '#636e72', fontWeight: 'bold' }
};