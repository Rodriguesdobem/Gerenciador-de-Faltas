import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';

function AppContent() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [turmaSearchTerm, setTurmaSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showPageList, setShowPageList] = useState(false);
  const [selectedTurma, setSelectedTurma] = useState(null);
  const [selectedTurmaRegister, setSelectedTurmaRegister] = useState('');
  const [selectedMateriaRegister, setSelectedMateriaRegister] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [attendanceData, setAttendanceData] = useState({});
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  
  const userPages = [
    { id: 'home', name: '🏠 Página Inicial', description: 'Tela principal do sistema' },
    { id: 'students', name: '👥 Consulta de Turmas', description: 'Lista e detalhes das turmas' },
    { id: 'reports', name: '📈 Relatórios', description: 'Gerar relatórios detalhados' },
    { id: 'qr-generator', name: '📱 Gerador QR Code', description: 'Gerar QR codes para presença' }
  ];
  
  const adminPages = [
    { id: 'admin-dashboard', name: '⚙️ Dashboard Admin', description: 'Painel administrativo' },
    { id: 'register', name: '✏️ Registrar Presença', description: 'Marcar presença ou falta' },
    { id: 'reports', name: '📈 Relatórios', description: 'Gerar relatórios detalhados' },
    { id: 'user-management', name: '👥 Gerenciar Usuários', description: 'Adicionar/remover usuários' },
    { id: 'system-config', name: '🔧 Configurações', description: 'Configurações do sistema' },
    { id: 'audit-logs', name: '📋 Logs de Auditoria', description: 'Histórico de ações do sistema' }
  ];
  
  const pages = isAdmin ? adminPages : userPages;
  
  const filteredPages = pages.filter(page => 
    page.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    page.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const students = [
    {
      id: 1,
      name: 'João Silva',
      turma: '9º A',
      classes: [
        { date: '2025-01-15', subject: 'Piano', status: 'presente' },
        { date: '2025-01-16', subject: 'Teoria Musical', status: 'falta' },
        { date: '2025-01-17', subject: 'Canto', status: 'presente' },
        { date: '2025-01-18', subject: 'Violão', status: 'falta' },
        { date: '2025-01-19', subject: 'Percussão', status: 'presente' }
      ]
    },
    {
      id: 2,
      name: 'Ana Oliveira',
      turma: '9º A',
      classes: [
        { date: '2025-01-15', subject: 'Piano', status: 'presente' },
        { date: '2025-01-16', subject: 'Teoria Musical', status: 'presente' },
        { date: '2025-01-17', subject: 'Canto', status: 'falta' },
        { date: '2025-01-18', subject: 'Violão', status: 'presente' }
      ]
    },
    {
      id: 3,
      name: 'Carlos Mendes',
      turma: '9º A',
      classes: [
        { date: '2025-01-15', subject: 'Piano', status: 'falta' },
        { date: '2025-01-16', subject: 'Teoria Musical', status: 'presente' },
        { date: '2025-01-17', subject: 'Canto', status: 'presente' },
        { date: '2025-01-18', subject: 'Violão', status: 'presente' },
        { date: '2025-01-19', subject: 'Percussão', status: 'falta' }
      ]
    },
    {
      id: 4,
      name: 'Maria Santos',
      turma: '8º B',
      classes: [
        { date: '2025-01-15', subject: 'Flauta', status: 'presente' },
        { date: '2025-01-16', subject: 'Harmonia', status: 'presente' },
        { date: '2025-01-17', subject: 'Coral', status: 'falta' },
        { date: '2025-01-18', subject: 'Contraponto', status: 'presente' }
      ]
    },
    {
      id: 5,
      name: 'Lucas Ferreira',
      turma: '8º B',
      classes: [
        { date: '2025-01-15', subject: 'Flauta', status: 'falta' },
        { date: '2025-01-16', subject: 'Harmonia', status: 'presente' },
        { date: '2025-01-17', subject: 'Coral', status: 'presente' },
        { date: '2025-01-18', subject: 'Contraponto', status: 'falta' },
        { date: '2025-01-19', subject: 'Solfejo', status: 'presente' }
      ]
    },
    {
      id: 6,
      name: 'Beatriz Lima',
      turma: '8º B',
      classes: [
        { date: '2025-01-15', subject: 'Flauta', status: 'presente' },
        { date: '2025-01-16', subject: 'Harmonia', status: 'falta' },
        { date: '2025-01-17', subject: 'Coral', status: 'presente' },
        { date: '2025-01-18', subject: 'Contraponto', status: 'presente' }
      ]
    },
    {
      id: 7,
      name: 'Pedro Costa',
      turma: '7º C',
      classes: [
        { date: '2025-01-15', subject: 'Bateria', status: 'falta' },
        { date: '2025-01-16', subject: 'Solfejo', status: 'presente' },
        { date: '2025-01-17', subject: 'Saxofone', status: 'presente' }
      ]
    },
    {
      id: 8,
      name: 'Sofia Rodrigues',
      turma: '7º C',
      classes: [
        { date: '2025-01-15', subject: 'Bateria', status: 'presente' },
        { date: '2025-01-16', subject: 'Solfejo', status: 'falta' },
        { date: '2025-01-17', subject: 'Saxofone', status: 'presente' },
        { date: '2025-01-18', subject: 'Percussão', status: 'presente' }
      ]
    },
    {
      id: 9,
      name: 'Gabriel Alves',
      turma: '7º C',
      classes: [
        { date: '2025-01-15', subject: 'Bateria', status: 'presente' },
        { date: '2025-01-16', subject: 'Solfejo', status: 'presente' },
        { date: '2025-01-17', subject: 'Saxofone', status: 'falta' },
        { date: '2025-01-18', subject: 'Percussão', status: 'falta' },
        { date: '2025-01-19', subject: 'Teoria Musical', status: 'presente' }
      ]
    }
  ];

  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getAttendanceStats = (classes) => {
    const total = classes.length;
    const absences = classes.filter(c => c.status === 'falta').length;
    const percentage = total > 0 ? ((absences / total) * 100).toFixed(1) : 0;
    return { total, absences, percentage };
  };

  const HomePage = () => (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      overflow: 'auto',
      padding: '40px'
    }}>
      <h2 style={{
          textAlign: 'center',
          color: '#333',
          marginBottom: '50px',
          fontSize: '3em',
          fontWeight: '700',
          background: 'linear-gradient(135deg, #007bff, #0056b3)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>📝 Mural de Informações</h2>
        <button style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #007bff, #0056b3)',
          color: 'white',
          border: 'none',
          fontSize: '24px',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 4px 15px rgba(0, 123, 255, 0.3)',
          zIndex: 1000
        }}>+</button>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          <div style={{
            padding: '20px',
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
            border: '1px solid #f0f0f0'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '18px',
              paddingBottom: '15px',
              borderBottom: '2px solid #f8f9fa'
            }}>
              <div style={{
                fontSize: '2.5em',
                width: '60px',
                height: '60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f8f9fa',
                borderRadius: '50%',
                border: '2px solid #e0e0e0'
              }}>👩‍🏫</div>
              <div style={{display: 'flex', alignItems: 'center', gap: '10px', flex: 1}}>
                <div style={{fontWeight: 'bold', color: '#333', fontSize: '1.2em'}}>Profª Ana Silva</div>
                <div style={{color: '#666', fontSize: '0.9em'}}>Há 2 horas</div>
              </div>
            </div>
            <p style={{color: '#555', lineHeight: 1.6, margin: '0 0 15px 0', fontSize: '1.1em'}}>Parabéns aos alunos do coral que se apresentaram ontem! A performance de "Ave Maria" foi emocionante. Continuem praticando para o recital de março! 🎶</p>
            <div style={{
              width: '100%',
              height: '180px',
              background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
              border: '2px solid #e0e0e0',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3.5em',
              marginTop: '15px'
            }}>🎵</div>
          </div>
          
          <div style={{
            padding: '20px',
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
            border: '1px solid #f0f0f0'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '18px',
              paddingBottom: '15px',
              borderBottom: '2px solid #f8f9fa'
            }}>
              <div style={{
                fontSize: '2.5em',
                width: '60px',
                height: '60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f8f9fa',
                borderRadius: '50%',
                border: '2px solid #e0e0e0'
              }}>👨‍🎼</div>
              <div style={{display: 'flex', alignItems: 'center', gap: '10px', flex: 1}}>
                <div style={{fontWeight: 'bold', color: '#333', fontSize: '1.2em'}}>Prof. Carlos Santos</div>
                <div style={{color: '#666', fontSize: '0.9em'}}>Ontem</div>
              </div>
            </div>
            <p style={{color: '#555', lineHeight: 1.6, margin: '0 0 15px 0', fontSize: '1.1em'}}>Atenção alunos de piano! As partições para o concurso já estão disponíveis na secretaria. Não esqueçam: inscrições até dia 20/02. 🎹</p>
            <div style={{
              width: '100%',
              height: '180px',
              background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
              border: '2px solid #e0e0e0',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3.5em',
              marginTop: '15px'
            }}>🎹</div>
          </div>
          
          <div style={{
            padding: '20px',
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
            border: '1px solid #f0f0f0'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '18px',
              paddingBottom: '15px',
              borderBottom: '2px solid #f8f9fa'
            }}>
              <div style={{
                fontSize: '2.5em',
                width: '60px',
                height: '60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f8f9fa',
                borderRadius: '50%',
                border: '2px solid #e0e0e0'
              }}>👩‍💼</div>
              <div style={{display: 'flex', alignItems: 'center', gap: '10px', flex: 1}}>
                <div style={{fontWeight: 'bold', color: '#333', fontSize: '1.2em'}}>Coordenação</div>
                <div style={{color: '#666', fontSize: '0.9em'}}>2 dias atrás</div>
              </div>
            </div>
            <p style={{color: '#555', lineHeight: 1.6, margin: '0 0 15px 0', fontSize: '1.1em'}}>IMPORTANTE: A aula de teoria musical de quinta-feira será transferida para sexta-feira, mesmo horário. Motivo: manutenção da sala 3. Obrigada! 📝</p>
            <div style={{
              width: '100%',
              height: '180px',
              background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
              border: '2px solid #e0e0e0',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3.5em',
              marginTop: '15px'
            }}>🎼</div>
          </div>
          
          <div style={{
            padding: '20px',
            background: 'white',
            borderRadius: '12px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
            border: '1px solid #f0f0f0'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '18px',
              paddingBottom: '15px',
              borderBottom: '2px solid #f8f9fa'
            }}>
              <div style={{
                fontSize: '2.5em',
                width: '60px',
                height: '60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#f8f9fa',
                borderRadius: '50%',
                border: '2px solid #e0e0e0'
              }}>👨‍🎸</div>
              <div style={{display: 'flex', alignItems: 'center', gap: '10px', flex: 1}}>
                <div style={{fontWeight: 'bold', color: '#333', fontSize: '1.2em'}}>Prof. Miguel Rock</div>
                <div style={{color: '#666', fontSize: '0.9em'}}>3 dias atrás</div>
              </div>
            </div>
            <p style={{color: '#555', lineHeight: 1.6, margin: '0 0 15px 0', fontSize: '1.1em'}}>Galera do rock! Formamos uma banda com alunos da escola. Quem toca bateria e quer participar? Ensaios aos sábados às 14h. Vamos arrasar! 🎸🤘</p>
            <div style={{
              width: '100%',
              height: '180px',
              background: 'linear-gradient(135deg, #f8f9fa, #e9ecef)',
              border: '2px solid #e0e0e0',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3.5em',
              marginTop: '15px'
            }}>🎸</div>
          </div>
        </div>
    </div>
  );

  const StudentsPage = () => {
    const turmas = [
      { id: 1, name: '9º A', students: students.filter(s => s.turma === '9º A') },
      { id: 2, name: '8º B', students: students.filter(s => s.turma === '8º B') },
      { id: 3, name: '7º C', students: students.filter(s => s.turma === '7º C') }
    ];
    
    const filteredTurmas = turmas.filter(turma => 
      turma.name.toLowerCase().includes(turmaSearchTerm.toLowerCase())
    );
    
    return (
      <div style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        overflow: 'auto',
        padding: '40px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '50px'
        }}>
          <h2 style={{
            fontSize: '3em',
            fontWeight: '800',
            color: '#333',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>Consulta de Turmas</h2>
          <div>
            <input
              type="text"
              placeholder="🔍 Pesquisar turma..."
              value={turmaSearchTerm}
              onChange={(e) => setTurmaSearchTerm(e.target.value)}
              style={{
                width: '300px',
                padding: '10px 15px',
                border: '2px solid #e0e0e0',
                borderRadius: '5px',
                fontSize: '16px'
              }}
              autoFocus
            />
          </div>
        </div>
        
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          margin: '0 -40px -40px -40px',
          minHeight: 'calc(100vh - 200px)'
        }}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px'}}>
            {filteredTurmas.map(turma => {
              const totalStudents = turma.students.length;
              const avgAttendance = turma.students.reduce((acc, student) => {
                const stats = getAttendanceStats(student.classes);
                return acc + (100 - parseFloat(stats.percentage));
              }, 0) / totalStudents;
              
              return (
                <div key={turma.id} style={{
                  padding: '30px',
                  background: '#f8f9fa',
                  borderRadius: '15px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  border: '2px solid #e0e0e0',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                  textAlign: 'center'
                }} onClick={() => {
                  setSelectedTurma(turma);
                  navigate('/turma-details');
                }}>
                  <h3 style={{fontSize: '2em', marginBottom: '15px', color: '#333'}}>{turma.name}</h3>
                  <p style={{fontSize: '1.2em', color: '#666', marginBottom: '20px'}}>Alunos: {totalStudents}</p>
                  <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '1em', color: '#007bff', fontWeight: '600'}}>
                    <span>Alunos: {totalStudents}</span>
                    <span>Frequência: {avgAttendance.toFixed(1)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };



  const RegisterPage = () => {
    const filteredStudentsRegister = (selectedTurmaRegister && selectedMateriaRegister) 
      ? students.filter(student => 
          student.turma === selectedTurmaRegister && 
          student.classes.some(c => c.subject === selectedMateriaRegister)
        )
      : [];
    
    const handleAttendance = (studentId, status) => {
      const key = `${selectedTurmaRegister}-${selectedMateriaRegister}`;
      setAttendanceData(prev => ({
        ...prev,
        [key]: {
          ...prev[key],
          [studentId]: status
        }
      }));
    };
    
    const getAttendanceStatus = (studentId) => {
      const key = `${selectedTurmaRegister}-${selectedMateriaRegister}`;
      return attendanceData[key]?.[studentId] || null;
    };
    
    const saveAttendance = () => {
      const key = `${selectedTurmaRegister}-${selectedMateriaRegister}`;
      const currentData = attendanceData[key] || {};
      const registeredCount = Object.keys(currentData).length;
      
      if (registeredCount === 0) {
        alert('Nenhuma presença foi registrada!');
        return;
      }
      
      alert(`Presença salva com sucesso!\n${registeredCount} alunos registrados para ${selectedTurmaRegister} - ${selectedMateriaRegister}`);
    };
    
    const clearAttendance = () => {
      const key = `${selectedTurmaRegister}-${selectedMateriaRegister}`;
      setAttendanceData(prev => ({
        ...prev,
        [key]: {}
      }));
    };
    
    return (
      <div style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        overflow: 'auto',
        padding: '40px'
      }}>
        <h2 style={{
          textAlign: 'center',
          fontSize: '3em',
          fontWeight: '800',
          color: '#333',
          background: 'linear-gradient(135deg, #007bff, #0056b3)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '50px'
        }}>Registrar Presença</h2>
        <div className="register-form">
          <div className="form-controls">
            <select 
              value={selectedTurmaRegister} 
              onChange={(e) => {
                setSelectedTurmaRegister(e.target.value);
                if (e.target.value === '') setSelectedMateriaRegister('');
              }}
            >
              <option value="">Selecionar Turma</option>
              <option value="9º A">9º A</option>
              <option value="8º B">8º B</option>
              <option value="7º C">7º C</option>
            </select>
            <select 
              value={selectedMateriaRegister}
              onChange={(e) => setSelectedMateriaRegister(e.target.value)}
              disabled={!selectedTurmaRegister}
            >
              <option value="">Selecionar Matéria</option>
              <option value="Piano">Piano</option>
              <option value="Teoria Musical">Teoria Musical</option>
              <option value="Canto">Canto</option>
              <option value="Violão">Violão</option>
              <option value="Percussão">Percussão</option>
              <option value="Flauta">Flauta</option>
              <option value="Harmonia">Harmonia</option>
              <option value="Coral">Coral</option>
              <option value="Contraponto">Contraponto</option>
              <option value="Solfejo">Solfejo</option>
              <option value="Bateria">Bateria</option>
              <option value="Saxofone">Saxofone</option>
            </select>
          </div>
          {selectedTurmaRegister && selectedMateriaRegister && (
            <div className="students-attendance">
              <div className="attendance-header">
                <div className="attendance-title">
                  📋 Lista de Presença - {selectedTurmaRegister} - {selectedMateriaRegister}
                </div>
                <div className="attendance-count">
                  {filteredStudentsRegister.length} alunos
                </div>
              </div>
              {filteredStudentsRegister.map(student => {
                const status = getAttendanceStatus(student.id);
                return (
                  <div key={student.id} className="attendance-row" style={{
                    backgroundColor: status === 'presente' ? '#d4edda' : status === 'falta' ? '#f8d7da' : 'white'
                  }}>
                    <div className="student-name">
                      {student.name}
                      {status && (
                        <span style={{ marginLeft: '10px', fontSize: '0.9em', color: '#666' }}>
                          ({status === 'presente' ? 'Presente' : 'Falta'})
                        </span>
                      )}
                    </div>
                    <div className="attendance-buttons">
                      <button 
                        className={`present ${status === 'presente' ? 'selected' : ''}`}
                        onClick={() => handleAttendance(student.id, 'presente')}
                        style={{
                          opacity: status === 'presente' ? 1 : status === 'falta' ? 0.6 : 1
                        }}
                      >
                        Presente
                      </button>
                      <button 
                        className={`absent ${status === 'falta' ? 'selected' : ''}`}
                        onClick={() => handleAttendance(student.id, 'falta')}
                        style={{
                          opacity: status === 'falta' ? 1 : status === 'presente' ? 0.6 : 1
                        }}
                      >
                        Falta
                      </button>
                    </div>
                  </div>
                );
              })}
              <div style={{ display: 'flex', gap: '15px', marginTop: '20px', justifyContent: 'center' }}>
                <button className="report-btn" onClick={saveAttendance}>
                  Salvar Presença
                </button>
                <button 
                  className="close-button" 
                  onClick={clearAttendance}
                  style={{ padding: '15px 30px' }}
                >
                  Limpar Tudo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const ReportsPage = () => (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      overflow: 'auto',
      padding: '40px'
    }}>
      <h2 style={{
        textAlign: 'center',
        fontSize: '3em',
        fontWeight: '800',
        color: '#333',
        background: 'linear-gradient(135deg, #007bff, #0056b3)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '50px'
      }}>Relatórios</h2>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px', maxWidth: '800px', margin: '0 auto'}}>
        <div style={{
          background: 'white',
          padding: '40px 30px',
          borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          textAlign: 'center',
          transition: 'all 0.3s ease',
          border: '2px solid #f0f0f0',
          cursor: 'pointer'
        }}>
          <div style={{fontSize: '4em', marginBottom: '20px'}}>📊</div>
          <h3 style={{fontSize: '1.8em', marginBottom: '15px', color: '#333'}}>Relatório Mensal</h3>
          <p style={{fontSize: '1.1em', color: '#666', marginBottom: '25px'}}>Visualize dados de presença do mês atual</p>
          <button className="report-btn" onClick={() => navigate('/monthly-report')} style={{width: '200px'}}>Gerar Relatório</button>
        </div>
        <div style={{
          background: 'white',
          padding: '40px 30px',
          borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          textAlign: 'center',
          transition: 'all 0.3s ease',
          border: '2px solid #f0f0f0',
          cursor: 'pointer'
        }}>
          <div style={{fontSize: '4em', marginBottom: '20px'}}>👥</div>
          <h3 style={{fontSize: '1.8em', marginBottom: '15px', color: '#333'}}>Relatório por Turma</h3>
          <p style={{fontSize: '1.1em', color: '#666', marginBottom: '25px'}}>Análise detalhada por turma específica</p>
          <button className="report-btn" onClick={() => navigate('/class-report')} style={{width: '200px'}}>Gerar Relatório</button>
        </div>
        <div style={{
          background: 'white',
          padding: '40px 30px',
          borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          textAlign: 'center',
          transition: 'all 0.3s ease',
          border: '2px solid #f0f0f0',
          cursor: 'pointer'
        }}>
          <div style={{fontSize: '4em', marginBottom: '20px'}}>👤</div>
          <h3 style={{fontSize: '1.8em', marginBottom: '15px', color: '#333'}}>Relatório Individual</h3>
          <p style={{fontSize: '1.1em', color: '#666', marginBottom: '25px'}}>Histórico completo de um aluno</p>
          <button className="report-btn" onClick={() => navigate('/individual-report')} style={{width: '200px'}}>Gerar Relatório</button>
        </div>
        <div style={{
          background: 'white',
          padding: '40px 30px',
          borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          textAlign: 'center',
          transition: 'all 0.3s ease',
          border: '2px solid #f0f0f0',
          cursor: 'pointer'
        }}>
          <div style={{fontSize: '4em', marginBottom: '20px'}}>📄</div>
          <h3 style={{fontSize: '1.8em', marginBottom: '15px', color: '#333'}}>Exportar PDF</h3>
          <p style={{fontSize: '1.1em', color: '#666', marginBottom: '25px'}}>Baixe relatórios em formato PDF</p>
          <button className="report-btn" onClick={() => navigate('/export-pdf')} style={{width: '200px'}}>Exportar</button>
        </div>
      </div>
    </div>
  );

  const MonthlyReportPage = () => {
    const currentMonth = new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    const totalClasses = students.reduce((acc, student) => acc + student.classes.length, 0);
    const totalAbsences = students.reduce((acc, student) => 
      acc + student.classes.filter(c => c.status === 'falta').length, 0
    );
    const attendanceRate = ((totalClasses - totalAbsences) / totalClasses * 100).toFixed(1);
    
    return (
      <div style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        overflow: 'auto',
        padding: '40px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '50px'
        }}>
          <h2 style={{
            fontSize: '2.5em',
            fontWeight: '800',
            color: '#333',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>Relatório Mensal - {currentMonth}</h2>
          <button onClick={() => navigate('/reports')} style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '600'
          }}>
            ← Voltar aos Relatórios
          </button>
        </div>
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px', marginBottom: '50px'}}>
          <div style={{textAlign: 'center'}}>
            <div style={{fontSize: '4em', marginBottom: '15px'}}>📚</div>
            <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{totalClasses}</h3>
            <p style={{fontSize: '1.2em', color: '#666'}}>Total de Aulas</p>
          </div>
          <div style={{textAlign: 'center'}}>
            <div style={{fontSize: '4em', marginBottom: '15px'}}>❌</div>
            <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{totalAbsences}</h3>
            <p style={{fontSize: '1.2em', color: '#666'}}>Total de Faltas</p>
          </div>
          <div style={{textAlign: 'center'}}>
            <div style={{fontSize: '4em', marginBottom: '15px'}}>📈</div>
            <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{attendanceRate}%</h3>
            <p style={{fontSize: '1.2em', color: '#666'}}>Taxa de Presença</p>
          </div>
          <div style={{textAlign: 'center'}}>
            <div style={{fontSize: '4em', marginBottom: '15px'}}>👥</div>
            <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{students.length}</h3>
            <p style={{fontSize: '1.2em', color: '#666'}}>Alunos Ativos</p>
          </div>
        </div>
        
        <div className="student-details">
          <h3>Resumo por Matéria</h3>
          <table>
            <thead>
              <tr><th>Matéria</th><th>Aulas</th><th>Faltas</th><th>Taxa de Presença</th></tr>
            </thead>
            <tbody>
              {['Piano', 'Teoria Musical', 'Canto', 'Violão', 'Percussão'].map(subject => {
                const subjectClasses = students.reduce((acc, s) => 
                  acc + s.classes.filter(c => c.subject === subject).length, 0
                );
                const subjectAbsences = students.reduce((acc, s) => 
                  acc + s.classes.filter(c => c.subject === subject && c.status === 'falta').length, 0
                );
                const subjectRate = subjectClasses > 0 ? ((subjectClasses - subjectAbsences) / subjectClasses * 100).toFixed(1) : 0;
                
                return (
                  <tr key={subject}>
                    <td>{subject}</td>
                    <td>{subjectClasses}</td>
                    <td>{subjectAbsences}</td>
                    <td className={subjectRate > 75 ? 'safe' : 'danger'}>{subjectRate}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const ClassReportPage = () => {
    const [selectedClass, setSelectedClass] = useState('');
    const [expandedStudent, setExpandedStudent] = useState(null);
    
    const turmas = ['9º A', '8º B', '7º C'];
    const classStudents = selectedClass ? students.filter(s => s.turma === selectedClass) : [];
    
    // Calcular estatísticas da turma
    const getClassStats = () => {
      if (!classStudents.length) return null;
      
      const totalClasses = classStudents.reduce((acc, s) => acc + s.classes.length, 0);
      const totalAbsences = classStudents.reduce((acc, s) => 
        acc + s.classes.filter(c => c.status === 'falta').length, 0
      );
      const attendanceRate = totalClasses > 0 ? ((totalClasses - totalAbsences) / totalClasses * 100).toFixed(1) : 0;
      
      return {
        totalStudents: classStudents.length,
        totalClasses,
        totalAbsences,
        attendanceRate
      };
    };
    
    const classStats = getClassStats();
    
    return (
      <div style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        overflow: 'auto',
        padding: '40px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '50px'
        }}>
          <h2 style={{
            fontSize: '2.5em',
            fontWeight: '800',
            color: '#333',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>Relatório por Turma</h2>
          <button onClick={() => navigate('/reports')} style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '600'
          }}>
            ← Voltar aos Relatórios
          </button>
        </div>
        
        <div className="register-form">
          <select 
            value={selectedClass}
            onChange={(e) => {
              setSelectedClass(e.target.value);
              setExpandedStudent(null);
            }}
            style={{ width: '300px', margin: '0 auto' }}
          >
            <option value="">Selecionar Turma</option>
            {turmas.map(turma => (
              <option key={turma} value={turma}>{turma}</option>
            ))}
          </select>
        </div>
        
        {selectedClass && classStats && (
          <>
            {/* Estatísticas Gerais da Turma */}
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px', marginBottom: '50px'}}>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '4em', marginBottom: '15px'}}>👥</div>
                <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{classStats.totalStudents}</h3>
                <p style={{fontSize: '1.2em', color: '#666'}}>Alunos na Turma</p>
              </div>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '4em', marginBottom: '15px'}}>📚</div>
                <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{classStats.totalClasses}</h3>
                <p style={{fontSize: '1.2em', color: '#666'}}>Total de Aulas</p>
              </div>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '4em', marginBottom: '15px'}}>❌</div>
                <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{classStats.totalAbsences}</h3>
                <p style={{fontSize: '1.2em', color: '#666'}}>Total de Faltas</p>
              </div>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '4em', marginBottom: '15px'}}>📈</div>
                <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{classStats.attendanceRate}%</h3>
                <p style={{fontSize: '1.2em', color: '#666'}}>Taxa de Presença</p>
              </div>
            </div>
            
            {/* Lista de Alunos com Detalhes */}
            <div className="student-details">
              <h3>📋 Relatório Detalhado - Turma {selectedClass}</h3>
              <p style={{marginBottom: '20px', color: '#666'}}>Clique no nome do aluno para ver o histórico completo de aulas</p>
              
              {classStudents.map(student => {
                const stats = getAttendanceStats(student.classes);
                const isExpanded = expandedStudent === student.id;
                
                return (
                  <div key={student.id} style={{marginBottom: '20px', border: '1px solid #ddd', borderRadius: '8px'}}>
                    {/* Resumo do Aluno */}
                    <div 
                      onClick={() => setExpandedStudent(isExpanded ? null : student.id)}
                      style={{
                        padding: '15px',
                        backgroundColor: '#f8f9fa',
                        cursor: 'pointer',
                        borderRadius: '8px 8px 0 0',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div>
                        <strong style={{fontSize: '16px'}}>{student.name}</strong>
                        <div style={{fontSize: '14px', color: '#666', marginTop: '5px'}}>
                          {stats.total} aulas • {stats.absences} faltas • {(100 - parseFloat(stats.percentage)).toFixed(1)}% presença
                        </div>
                      </div>
                      <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                        <span className={stats.percentage > 25 ? 'danger' : stats.percentage > 15 ? '' : 'safe'}>
                          {stats.percentage > 25 ? '🚨 Crítico' : stats.percentage > 15 ? '⚠️ Atenção' : '✅ Normal'}
                        </span>
                        <span style={{fontSize: '18px'}}>{isExpanded ? '▼' : '▶'}</span>
                      </div>
                    </div>
                    
                    {/* Histórico Detalhado */}
                    {isExpanded && (
                      <div style={{padding: '15px'}}>
                        <h4 style={{marginBottom: '15px', color: '#333'}}>📅 Histórico Completo de Aulas</h4>
                        
                        {student.classes.length > 0 ? (
                          <table style={{width: '100%', fontSize: '14px'}}>
                            <thead>
                              <tr style={{backgroundColor: '#f1f3f4'}}>
                                <th style={{padding: '10px', textAlign: 'left'}}>Data</th>
                                <th style={{padding: '10px', textAlign: 'left'}}>Matéria</th>
                                <th style={{padding: '10px', textAlign: 'center'}}>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {student.classes
                                .sort((a, b) => new Date(b.date) - new Date(a.date))
                                .map((classItem, index) => (
                                <tr key={index} style={{borderBottom: '1px solid #eee'}}>
                                  <td style={{padding: '8px'}}>
                                    {new Date(classItem.date).toLocaleDateString('pt-BR', {
                                      day: '2-digit',
                                      month: '2-digit',
                                      year: 'numeric'
                                    })}
                                  </td>
                                  <td style={{padding: '8px'}}>
                                    <strong>{classItem.subject}</strong>
                                  </td>
                                  <td style={{padding: '8px', textAlign: 'center'}}>
                                    <span className={classItem.status} style={{
                                      padding: '4px 8px',
                                      borderRadius: '12px',
                                      fontSize: '12px',
                                      fontWeight: 'bold'
                                    }}>
                                      {classItem.status === 'presente' ? '✅ Presente' : '❌ Falta'}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        ) : (
                          <p style={{color: '#666', fontStyle: 'italic'}}>Nenhuma aula registrada para este aluno.</p>
                        )}
                        
                        {/* Resumo por Matéria */}
                        <div style={{marginTop: '20px'}}>
                          <h5 style={{marginBottom: '10px'}}>📊 Resumo por Matéria:</h5>
                          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px'}}>
                            {['Piano', 'Teoria Musical', 'Canto', 'Violão', 'Percussão'].map(subject => {
                              const subjectClasses = student.classes.filter(c => c.subject === subject);
                              const subjectAbsences = subjectClasses.filter(c => c.status === 'falta').length;
                              const subjectRate = subjectClasses.length > 0 ? 
                                ((subjectClasses.length - subjectAbsences) / subjectClasses.length * 100).toFixed(1) : 0;
                              
                              if (subjectClasses.length === 0) return null;
                              
                              return (
                                <div key={subject} style={{
                                  padding: '8px',
                                  backgroundColor: '#f8f9fa',
                                  borderRadius: '6px',
                                  fontSize: '12px'
                                }}>
                                  <div><strong>{subject}</strong></div>
                                  <div>{subjectClasses.length} aulas • {subjectAbsences} faltas</div>
                                  <div className={subjectRate > 75 ? 'safe' : subjectRate > 60 ? '' : 'danger'}>
                                    {subjectRate}% presença
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    );
  };

  const IndividualReportPage = () => {
    const [selectedStudentId, setSelectedStudentId] = useState('');
    const selectedStudentData = students.find(s => s.id === parseInt(selectedStudentId));
    
    return (
      <div style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        overflow: 'auto',
        padding: '40px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '50px'
        }}>
          <h2 style={{
            fontSize: '2.5em',
            fontWeight: '800',
            color: '#333',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>Relatório Individual</h2>
          <button onClick={() => navigate('/reports')} style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '600'
          }}>
            ← Voltar aos Relatórios
          </button>
        </div>
        
        <div className="register-form">
          <select 
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            style={{ 
              width: '400px', 
              margin: '0 auto',
              border: '2px solid #ddd',
              borderRadius: '8px',
              padding: '8px',
              fontSize: '14px',
              backgroundColor: '#fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}

          >
            <option value="">Selecionar Aluno</option>
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.name} - {student.turma}
              </option>
            ))}
          </select>
        </div>
        
        {selectedStudentData && (
          <>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px', marginBottom: '50px'}}>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '4em', marginBottom: '15px'}}>👤</div>
                <h3 style={{fontSize: '1.8em', color: '#333', marginBottom: '10px'}}>{selectedStudentData.name}</h3>
                <p style={{fontSize: '1.2em', color: '#666'}}>Turma: {selectedStudentData.turma}</p>
              </div>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '4em', marginBottom: '15px'}}>📚</div>
                <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{selectedStudentData.classes.length}</h3>
                <p style={{fontSize: '1.2em', color: '#666'}}>Total de Aulas</p>
              </div>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '4em', marginBottom: '15px'}}>❌</div>
                <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{selectedStudentData.classes.filter(c => c.status === 'falta').length}</h3>
                <p style={{fontSize: '1.2em', color: '#666'}}>Total de Faltas</p>
              </div>
              <div style={{textAlign: 'center'}}>
                <div style={{fontSize: '4em', marginBottom: '15px'}}>📈</div>
                <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{(100 - parseFloat(getAttendanceStats(selectedStudentData.classes).percentage)).toFixed(1)}%</h3>
                <p style={{fontSize: '1.2em', color: '#666'}}>Taxa de Presença</p>
              </div>
            </div>
            
            <div className="student-details">
              <h3>Histórico de Aulas</h3>
              <table>
                <thead>
                  <tr><th>Data</th><th>Matéria</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {selectedStudentData.classes.map((c, i) => (
                    <tr key={i}>
                      <td>{new Date(c.date).toLocaleDateString('pt-BR')}</td>
                      <td>{c.subject}</td>
                      <td className={c.status}>
                        {c.status === 'presente' ? '✅ Presente' : '❌ Falta'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    );
  };

  const ExportPdfPage = () => {
    const [exportType, setExportType] = useState('');
    const [selectedOption, setSelectedOption] = useState('');
    
    const handleExport = () => {
      if (!exportType) {
        alert('Selecione um tipo de relatório!');
        return;
      }
      
      let message = `Exportando ${exportType}`;
      if (selectedOption) {
        message += ` - ${selectedOption}`;
      }
      message += ' em PDF...';
      
      alert(message + '\n\nArquivo será baixado em breve!');
    };
    
    return (
      <div style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        overflow: 'auto',
        padding: '40px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '50px'
        }}>
          <h2 style={{
            fontSize: '2.5em',
            fontWeight: '800',
            color: '#333',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>Exportar Relatórios em PDF</h2>
          <button onClick={() => navigate('/reports')} style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '600'
          }}>
            ← Voltar aos Relatórios
          </button>
        </div>
        
        <div className="register-form">
          <h3>Selecione o tipo de relatório:</h3>
          <select 
            value={exportType}
            onChange={(e) => {
              setExportType(e.target.value);
              setSelectedOption('');
            }}
          >
            <option value="">Escolher tipo de relatório</option>
            <option value="Relatório Mensal">Relatório Mensal</option>
            <option value="Relatório por Turma">Relatório por Turma</option>
            <option value="Relatório Individual">Relatório Individual</option>
            <option value="Relatório Geral">Relatório Geral</option>
          </select>
          
          {exportType === 'Relatório por Turma' && (
            <select 
              value={selectedOption}
              onChange={(e) => setSelectedOption(e.target.value)}
            >
              <option value="">Selecionar Turma</option>
              <option value="9º A">9º A</option>
              <option value="8º B">8º B</option>
              <option value="7º C">7º C</option>
            </select>
          )}
          
          {exportType === 'Relatório Individual' && (
            <select 
              value={selectedOption}
              onChange={(e) => setSelectedOption(e.target.value)}
            >
              <option value="">Selecionar Aluno</option>
              {students.map(student => (
                <option key={student.id} value={student.name}>
                  {student.name} - {student.turma}
                </option>
              ))}
            </select>
          )}
          
          <button className="report-btn" onClick={handleExport}>
            📄 Exportar PDF
          </button>
        </div>
        
        <div style={{marginTop: '50px'}}>
          <h3 style={{textAlign: 'center', fontSize: '2em', marginBottom: '40px', color: '#333'}}>Formatos Disponíveis</h3>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px'}}>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '4em', marginBottom: '20px'}}>📊</div>
              <h3 style={{fontSize: '1.5em', marginBottom: '15px', color: '#333'}}>PDF Padrão</h3>
              <p style={{fontSize: '1.1em', color: '#666'}}>Relatório completo com gráficos</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '4em', marginBottom: '20px'}}>📋</div>
              <h3 style={{fontSize: '1.5em', marginBottom: '15px', color: '#333'}}>PDF Resumido</h3>
              <p style={{fontSize: '1.1em', color: '#666'}}>Apenas dados essenciais</p>
            </div>
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '4em', marginBottom: '20px'}}>📈</div>
              <h3 style={{fontSize: '1.5em', marginBottom: '15px', color: '#333'}}>PDF com Gráficos</h3>
              <p style={{fontSize: '1.1em', color: '#666'}}>Visualizações detalhadas</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ProfilePage = () => (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      overflow: 'auto',
      padding: '40px'
    }}>
      <h2 style={{
        textAlign: 'center',
        fontSize: '3em',
        fontWeight: '800',
        color: '#333',
        background: 'linear-gradient(135deg, #007bff, #0056b3)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '50px'
      }}>Perfil do Usuário</h2>
      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-avatar">👨‍🏫</div>
          <h3>{isAdmin ? 'Guilherme Castro' : 'Prof. João Silva'}</h3>
          <p>{isAdmin ? 'Admin' : 'Professor'}</p>
        </div>
        <div className="profile-info">
          <div className="info-section">
            <h4>Informações Pessoais</h4>
            <div className="info-item">
              <label>Nome:</label>
              <input type="text" value={isAdmin ? 'Guilherme Castro' : 'Prof. João Silva'} readOnly />
            </div>
            <div className="info-item">
              <label>Email:</label>
              <input type="email" value={isAdmin ? 'guilherme.castro@admin.com' : 'joao.silva@escola.com'} readOnly />
            </div>
            <div className="info-item">
              <label>Telefone:</label>
              <input type="tel" value="(11) 99999-8888" readOnly />
            </div>
          </div>
          <div className="info-section">
            <h4>Configurações</h4>
            <button className="config-btn">Alterar Senha</button>
            <button className="config-btn">Notificações</button>
          </div>
        </div>
      </div>
    </div>
  );

  const LoginPage = () => (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <img src="/logo.jpg" alt="Absence Manager" style={{maxWidth: '230px', height: 'auto', border: '2px solid #ddd', borderRadius: '8px', display: 'block', margin: '-20px auto 0 auto'}} />
          <p style={{textAlign: 'center'}}>Sistema de Gerenciamento de Faltas</p>
        </div>
        <div className="login-form">
          <input type="text" placeholder="Usuário" />
          <input type="password" placeholder="Senha" />
          <button 
            className="login-btn"
            onClick={() => {
              setIsLoggedIn(true);
              setIsAdmin(false);
              navigate('/');
            }}
          >
            Entrar
          </button>
          <button 
            className="admin-login-btn"
            onClick={() => {
              setIsLoggedIn(true);
              setIsAdmin(true);
              navigate('/');
            }}
          >
            Logar como admin
          </button>
        </div>
      </div>
    </div>
  );

  const TurmaDetailsPage = () => (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      overflow: 'auto',
      padding: '40px'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '50px'
      }}>
        <h2 style={{
          fontSize: '2.5em',
          fontWeight: '800',
          color: '#333',
          background: 'linear-gradient(135deg, #007bff, #0056b3)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>Turma {selectedTurma?.name} - Alunos</h2>
        <button onClick={() => { navigate('/students'); setSelectedStudent(null); }} style={{
          padding: '12px 24px',
          background: 'linear-gradient(135deg, #007bff, #0056b3)',
          color: 'white',
          border: 'none',
          borderRadius: '25px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: '600'
        }}>
          ← Voltar para Turmas
        </button>
      </div>
      
      <div style={{display: 'grid', gridTemplateColumns: '1fr', gap: '20px'}}>
        {selectedTurma?.students.map(student => {
          const stats = getAttendanceStats(student.classes);
          return (
            <div key={student.id} style={{display: 'flex', flexDirection: 'column'}}>
              <div style={{
                padding: '25px',
                background: 'white',
                borderRadius: '15px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                border: '2px solid #e0e0e0',
                boxShadow: '0 8px 25px rgba(0,0,0,0.08)'
              }} onClick={() => setSelectedStudent(selectedStudent?.id === student.id ? null : student)}>
                <h3 style={{fontSize: '1.5em', marginBottom: '10px', color: '#333'}}>{student.name}</h3>
                <p style={{fontSize: '1.1em', color: '#666', marginBottom: '15px'}}>Turma: {student.turma}</p>
                <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '1em', fontWeight: '600'}}>
                  <span style={{color: '#007bff'}}>Aulas: {stats.total}</span>
                  <span style={{color: stats.percentage > 25 ? '#dc3545' : '#28a745'}}>
                    Faltas: {stats.percentage}%
                  </span>
                </div>
              </div>
              
              {selectedStudent?.id === student.id && (
                <div className="student-details">
                  <div className="details-header">
                    <h3>Detalhes - {student.name}</h3>
                    <button onClick={() => setSelectedStudent(null)} className="close-button">
                      ✖ Fechar
                    </button>
                  </div>
                  <div className="attendance-stats">
                    <div className="progress-bar">
                      <div className="progress" style={{width: `${100 - stats.percentage}%`}}></div>
                    </div>
                    <span>{100 - stats.percentage}% de presença</span>
                  </div>
                  <table>
                    <thead>
                      <tr><th>Data</th><th>Matéria</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      {student.classes.map((c, i) => (
                        <tr key={i}>
                          <td>{new Date(c.date).toLocaleDateString('pt-BR')}</td>
                          <td>{c.subject}</td>
                          <td className={c.status}>{c.status === 'presente' ? '✅' : '❌'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const AdminDashboardPage = () => (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      overflow: 'auto',
      padding: '40px'
    }}>
      <h2 style={{
        textAlign: 'center',
        fontSize: '3em',
        fontWeight: '800',
        color: '#333',
        background: 'linear-gradient(135deg, #007bff, #0056b3)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '50px'
      }}>Dashboard Administrativo</h2>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px', maxWidth: '800px', margin: '0 auto'}}>
        <div style={{
          background: '#f8f9fa',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          border: '2px solid #e0e0e0',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
        }}>
          <div style={{fontSize: '4em', marginBottom: '20px'}}>✏️</div>
          <h3 style={{fontSize: '1.8em', marginBottom: '15px', color: '#333'}}>Registrar Presença</h3>
          <p style={{fontSize: '1.1em', color: '#666', marginBottom: '25px'}}>Marcar presença ou falta dos alunos</p>
          <button className="report-btn" onClick={() => navigate('/register')} style={{width: '200px'}}>Registrar</button>
        </div>
        <div style={{
          background: '#f8f9fa',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          border: '2px solid #e0e0e0',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
        }}>
          <div style={{fontSize: '4em', marginBottom: '20px'}}>📊</div>
          <h3 style={{fontSize: '1.8em', marginBottom: '15px', color: '#333'}}>Estatísticas Gerais</h3>
          <p style={{fontSize: '1.1em', color: '#666', marginBottom: '25px'}}>Visão geral do sistema</p>
          <button className="report-btn" onClick={() => navigate('/statistics')} style={{width: '200px'}}>Ver Estatísticas</button>
        </div>
        <div style={{
          background: '#f8f9fa',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          border: '2px solid #e0e0e0',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
        }}>
          <div style={{fontSize: '4em', marginBottom: '20px'}}>🏫</div>
          <h3 style={{fontSize: '1.8em', marginBottom: '15px', color: '#333'}}>Turmas Ativas</h3>
          <p style={{fontSize: '1.1em', color: '#666', marginBottom: '25px'}}>15 turmas em funcionamento</p>
          <button className="report-btn" style={{width: '200px'}}>Ver Turmas</button>
        </div>
        <div style={{
          background: '#f8f9fa',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          border: '2px solid #e0e0e0',
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
        }}>
          <div style={{fontSize: '4em', marginBottom: '20px'}}>⚡</div>
          <h3 style={{fontSize: '1.8em', marginBottom: '15px', color: '#333'}}>Status do Sistema</h3>
          <p style={{fontSize: '1.1em', color: '#666', marginBottom: '25px'}}>Todos os serviços online</p>
          <button className="report-btn" style={{width: '200px'}}>Monitorar</button>
        </div>
      </div>
    </div>
  );

  const StatisticsPage = () => {
    const totalStudents = students.length;
    const totalClasses = students.reduce((acc, student) => acc + student.classes.length, 0);
    const totalAbsences = students.reduce((acc, student) => 
      acc + student.classes.filter(c => c.status === 'falta').length, 0
    );
    const attendanceRate = ((totalClasses - totalAbsences) / totalClasses * 100).toFixed(1);
    
    const turmaStats = [
      { name: '9º A', students: students.filter(s => s.turma === '9º A').length },
      { name: '8º B', students: students.filter(s => s.turma === '8º B').length },
      { name: '7º C', students: students.filter(s => s.turma === '7º C').length }
    ];
    
    return (
      <div style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        overflow: 'auto',
        padding: '40px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '50px'
        }}>
          <h2 style={{
            fontSize: '2.5em',
            fontWeight: '800',
            color: '#333',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>Estatísticas Gerais do Sistema</h2>
          <button onClick={() => navigate('/admin-dashboard')} style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '600'
          }}>
            ← Voltar ao Dashboard
          </button>
        </div>
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '30px', marginBottom: '50px'}}>
          <div style={{textAlign: 'center'}}>
            <div style={{fontSize: '4em', marginBottom: '15px'}}>👥</div>
            <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{totalStudents}</h3>
            <p style={{fontSize: '1.2em', color: '#666'}}>Total de Alunos</p>
          </div>
          <div style={{textAlign: 'center'}}>
            <div style={{fontSize: '4em', marginBottom: '15px'}}>📚</div>
            <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{totalClasses}</h3>
            <p style={{fontSize: '1.2em', color: '#666'}}>Total de Aulas</p>
          </div>
          <div style={{textAlign: 'center'}}>
            <div style={{fontSize: '4em', marginBottom: '15px'}}>❌</div>
            <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{totalAbsences}</h3>
            <p style={{fontSize: '1.2em', color: '#666'}}>Total de Faltas</p>
          </div>
          <div style={{textAlign: 'center'}}>
            <div style={{fontSize: '4em', marginBottom: '15px'}}>📈</div>
            <h3 style={{fontSize: '2.5em', color: '#333', marginBottom: '10px'}}>{attendanceRate}%</h3>
            <p style={{fontSize: '1.2em', color: '#666'}}>Taxa de Presença</p>
          </div>
        </div>
        
        <div className="student-details">
          <h3>Estatísticas por Turma</h3>
          <table>
            <thead>
              <tr><th>Turma</th><th>Alunos</th><th>Taxa de Presença</th><th>Status</th></tr>
            </thead>
            <tbody>
              {turmaStats.map(turma => {
                const turmaStudents = students.filter(s => s.turma === turma.name);
                const turmaClasses = turmaStudents.reduce((acc, s) => acc + s.classes.length, 0);
                const turmaAbsences = turmaStudents.reduce((acc, s) => 
                  acc + s.classes.filter(c => c.status === 'falta').length, 0
                );
                const turmaRate = turmaClasses > 0 ? ((turmaClasses - turmaAbsences) / turmaClasses * 100).toFixed(1) : 0;
                
                return (
                  <tr key={turma.name}>
                    <td>{turma.name}</td>
                    <td>{turma.students}</td>
                    <td>{turmaRate}%</td>
                    <td className={turmaRate > 75 ? 'safe' : 'danger'}>
                      {turmaRate > 75 ? '✅ Boa' : '⚠️ Atenção'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        <div className="student-details">
          <h3>Alunos com Maior Número de Faltas</h3>
          <table>
            <thead>
              <tr><th>Aluno</th><th>Turma</th><th>Total de Faltas</th><th>Taxa de Faltas</th></tr>
            </thead>
            <tbody>
              {students
                .map(student => {
                  const stats = getAttendanceStats(student.classes);
                  return { ...student, absences: stats.absences, percentage: stats.percentage };
                })
                .sort((a, b) => b.absences - a.absences)
                .slice(0, 5)
                .map(student => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.turma}</td>
                    <td>{student.absences}</td>
                    <td className={student.percentage > 25 ? 'danger' : 'safe'}>
                      {student.percentage}%
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const UserManagementPage = () => (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      overflow: 'auto',
      padding: '40px'
    }}>
      <h2 style={{
        textAlign: 'center',
        fontSize: '3em',
        fontWeight: '800',
        color: '#333',
        background: 'linear-gradient(135deg, #007bff, #0056b3)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '50px'
      }}>Gerenciamento de Usuários</h2>
      <div className="register-form">
        <div className="form-controls">
          <input type="text" placeholder="Nome do usuário" />
          <input type="email" placeholder="Email" />
        </div>
        <div className="form-controls">
          <select>
            <option value="">Tipo de usuário</option>
            <option value="aluno">Aluno</option>
            <option value="professor">Professor</option>
            <option value="coordenador">Coordenador</option>
            <option value="admin">Administrador</option>
          </select>
          <input type="password" placeholder="Senha temporária" />
        </div>
        <button className="report-btn">Criar Usuário</button>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px', marginTop: '40px'}}>
        <div style={{padding: '25px', background: 'white', borderRadius: '15px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}}>
          <h3 style={{fontSize: '1.5em', marginBottom: '15px', color: '#333'}}>Prof. Ana Silva</h3>
          <p style={{fontSize: '1.1em', color: '#666', marginBottom: '15px'}}>Email: ana.silva@escola.com</p>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '1em'}}>
            <span style={{color: '#007bff', fontWeight: '600'}}>Tipo: Professor</span>
            <span style={{color: '#28a745', fontWeight: '600'}}>Status: Ativo</span>
          </div>
        </div>
        <div style={{padding: '25px', background: 'white', borderRadius: '15px', boxShadow: '0 8px 25px rgba(0,0,0,0.1)'}}>
          <h3 style={{fontSize: '1.5em', marginBottom: '15px', color: '#333'}}>Coord. Carlos Santos</h3>
          <p style={{fontSize: '1.1em', color: '#666', marginBottom: '15px'}}>Email: carlos.santos@escola.com</p>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '1em'}}>
            <span style={{color: '#007bff', fontWeight: '600'}}>Tipo: Coordenador</span>
            <span style={{color: '#28a745', fontWeight: '600'}}>Status: Ativo</span>
          </div>
        </div>
      </div>
    </div>
  );

  const SystemConfigPage = () => (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      overflow: 'auto',
      padding: '40px'
    }}>
      <h2 style={{
        textAlign: 'center',
        fontSize: '3em',
        fontWeight: '800',
        color: '#333',
        background: 'linear-gradient(135deg, #007bff, #0056b3)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '50px'
      }}>Configurações do Sistema</h2>
      <div style={{display: 'flex', gap: '20px', flexWrap: 'wrap'}}>
        <div className="info-section" style={{flex: 1, minWidth: '400px'}}>
          <h4>Configurações Gerais</h4>
          <div className="info-item">
            <label>Nome da Escola:</label>
            <input type="text" value="Escola de Música Harmonia" />
          </div>
          <div className="info-item">
            <label>Ano Letivo:</label>
            <input type="text" value="2025" />
          </div>
          <div className="info-item">
            <label>Limite de Faltas (%):</label>
            <input type="number" value="25" />
          </div>
        </div>
        <div className="info-section" style={{flex: 1, minWidth: '400px'}}>
          <h4>Configurações de Backup</h4>
          <button className="config-btn">Fazer Backup Agora</button>
          <button className="config-btn">Restaurar Backup</button>
          <button className="config-btn">Configurar Backup Automático</button>
        </div>
      </div>
    </div>
  );

  const QrGeneratorPage = () => {
    const [selectedTurmaQr, setSelectedTurmaQr] = useState('');
    const [selectedMateriaQr, setSelectedMateriaQr] = useState('');
    const [qrGenerated, setQrGenerated] = useState(false);
    const [qrData, setQrData] = useState('');
    
    const generateQrCode = (text, size = 200) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = size;
      canvas.height = size;
      
      const moduleSize = size / 25;
      const pattern = [];
      
      // Gerar padrão baseado no texto
      for (let i = 0; i < text.length; i++) {
        pattern.push(text.charCodeAt(i) % 2);
      }
      
      // Preencher com padrão aleatório baseado no texto
      while (pattern.length < 625) {
        pattern.push((pattern[pattern.length - 1] + pattern[pattern.length - 2]) % 2);
      }
      
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);
      
      ctx.fillStyle = '#000000';
      for (let row = 0; row < 25; row++) {
        for (let col = 0; col < 25; col++) {
          if (pattern[row * 25 + col]) {
            ctx.fillRect(col * moduleSize, row * moduleSize, moduleSize, moduleSize);
          }
        }
      }
      
      return canvas.toDataURL();
    };
    
    const generateQr = () => {
      if (!selectedTurmaQr || !selectedMateriaQr) {
        alert('Selecione turma e matéria!');
        return;
      }
      
      const data = `PRESENCA:${selectedTurmaQr}:${selectedMateriaQr}:${new Date().toISOString()}`;
      setQrData(generateQrCode(data));
      setQrGenerated(true);
    };
    
    const saveQrCode = () => {
      const link = document.createElement('a');
      link.download = `qr-${selectedTurmaQr}-${selectedMateriaQr}-${new Date().toLocaleDateString('pt-BR').replace(/\//g, '-')}.png`;
      link.href = qrData;
      link.click();
    };
    
    return (
      <div style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
        overflow: 'auto',
        padding: '40px'
      }}>
        <h2 style={{
          textAlign: 'center',
          fontSize: '3em',
          fontWeight: '800',
          color: '#333',
          background: 'linear-gradient(135deg, #007bff, #0056b3)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '50px'
        }}>Gerador de QR Code</h2>
        <div style={{
          background: 'white',
          padding: '40px',
          borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          marginBottom: '40px',
          maxWidth: '600px',
          margin: '0 auto 40px auto'
        }}>
          <h3 style={{textAlign: 'center', fontSize: '1.5em', marginBottom: '30px', color: '#333'}}>Configurações do QR Code</h3>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px'}}>
            <select 
              value={selectedTurmaQr} 
              onChange={(e) => setSelectedTurmaQr(e.target.value)}
              style={{padding: '15px 20px', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '18px', background: '#f8f9fa'}}
            >
              <option value="">Selecionar Turma</option>
              <option value="9º A">9º A</option>
              <option value="8º B">8º B</option>
              <option value="7º C">7º C</option>
            </select>
            <select 
              value={selectedMateriaQr}
              onChange={(e) => setSelectedMateriaQr(e.target.value)}
              disabled={!selectedTurmaQr}
              style={{padding: '15px 20px', border: '2px solid #e0e0e0', borderRadius: '12px', fontSize: '18px', background: '#f8f9fa'}}
            >
              <option value="">Selecionar Matéria</option>
              <option value="Piano">Piano</option>
              <option value="Teoria Musical">Teoria Musical</option>
              <option value="Canto">Canto</option>
              <option value="Violão">Violão</option>
              <option value="Percussão">Percussão</option>
            </select>
          </div>
          <div style={{textAlign: 'center'}}>
            <button className="report-btn" onClick={generateQr} style={{width: '250px'}}>
              📱 Gerar QR Code
            </button>
          </div>
        </div>
        
        {qrGenerated && (
          <div style={{
            background: 'white',
            padding: '40px',
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            textAlign: 'center',
            maxWidth: '500px',
            margin: '0 auto'
          }}>
            <h3 style={{fontSize: '2em', marginBottom: '30px', color: '#333'}}>QR Code Gerado</h3>
            <div style={{
              border: '3px solid #007bff',
              margin: '30px auto',
              display: 'inline-block',
              padding: '20px',
              backgroundColor: '#fff',
              borderRadius: '15px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }}>
              <img src={qrData} alt="QR Code" style={{display: 'block'}} />
            </div>
            <div style={{
              background: '#f8f9fa',
              padding: '20px',
              borderRadius: '12px',
              marginBottom: '30px'
            }}>
              <p style={{fontSize: '1.5em', fontWeight: 'bold', color: '#333', marginBottom: '10px'}}>
                {selectedTurmaQr} - {selectedMateriaQr}
              </p>
              <p style={{fontSize: '1.2em', color: '#666', marginBottom: '10px'}}>
                Data: {new Date().toLocaleDateString('pt-BR')}
              </p>
              <p style={{fontSize: '1em', color: '#888'}}>
                Escaneie para registrar presença
              </p>
            </div>
            <button className="report-btn" onClick={saveQrCode} style={{width: '250px'}}>
              💾 Salvar QR Code
            </button>
          </div>
        )}
      </div>
    );
  };

  const AuditLogsPage = () => (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
      overflow: 'auto',
      padding: '40px'
    }}>
      <h2 style={{
        textAlign: 'center',
        fontSize: '3em',
        fontWeight: '800',
        color: '#333',
        background: 'linear-gradient(135deg, #007bff, #0056b3)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '50px'
      }}>Logs de Auditoria</h2>
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        marginTop: '20px',
        borderRadius: '15px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        background: 'white'
      }}>
        <thead>
          <tr><th style={{
            padding: '20px',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            color: 'white',
            fontWeight: '600',
            fontSize: '16px',
            textAlign: 'left'
          }}>Data/Hora</th><th style={{
            padding: '20px',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            color: 'white',
            fontWeight: '600',
            fontSize: '16px',
            textAlign: 'left'
          }}>Usuário</th><th style={{
            padding: '20px',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            color: 'white',
            fontWeight: '600',
            fontSize: '16px',
            textAlign: 'left'
          }}>Ação</th><th style={{
            padding: '20px',
            background: 'linear-gradient(135deg, #007bff, #0056b3)',
            color: 'white',
            fontWeight: '600',
            fontSize: '16px',
            textAlign: 'left'
          }}>Detalhes</th></tr>
        </thead>
        <tbody>
          <tr style={{borderBottom: '1px solid #f0f0f0'}}>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>15/01/2025 14:30</td>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>admin@escola.com</td>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>Login</td>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>Login administrativo realizado</td>
          </tr>
          <tr style={{borderBottom: '1px solid #f0f0f0', background: '#f8f9fa'}}>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>15/01/2025 14:25</td>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>prof.ana@escola.com</td>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>Registro de Presença</td>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>Turma 9º A - Piano</td>
          </tr>
          <tr style={{borderBottom: '1px solid #f0f0f0'}}>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>15/01/2025 14:20</td>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>coord.carlos@escola.com</td>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>Geração de Relatório</td>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>Relatório mensal - Janeiro 2025</td>
          </tr>
          <tr style={{background: '#f8f9fa'}}>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>15/01/2025 14:15</td>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>admin@escola.com</td>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>Criação de Usuário</td>
            <td style={{padding: '18px 20px', fontSize: '15px'}}>Novo professor: Maria Santos</td>
          </tr>
        </tbody>
      </table>
    </div>
  );

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  return (
    <div className="App">
      <nav className="navbar">
        <div className="left-section">
          <div className="list-wrapper">
            <button 
              className="list-button"
              onClick={() => setShowPageList(!showPageList)}
            >
              📋
            </button>
            
            {showPageList && (
              <div className="page-dropdown">
                <h4>Páginas Disponíveis</h4>
                {filteredPages.map(page => (
                  <div 
                    key={page.id}
                    className="page-item"
                    onClick={() => {
                      navigate(`/${page.id}`);
                      setShowPageList(false);
                    }}
                  >
                    <div className="page-name">{page.name}</div>
                    <div className="page-desc">{page.description}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="nav-brand" onClick={() => navigate('/')}>🏫 Absence Manager</div>
        </div>
        
        <div className="search-nav">
          <input
            type="text"
            placeholder="🔍 Pesquisar páginas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="nav-search"
          />
        </div>
        
        <div style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
          <button 
            className="profile-btn"
            onClick={() => navigate('/profile')}
          >
            👤
          </button>
          
          <button 
            onClick={() => setShowLogoutConfirm(true)}
            style={{
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
          >
            Sair
          </button>
        </div>

      </nav>

      <main style={{
        position: 'fixed',
        top: '80px',
        left: 0,
        right: 0,
        bottom: 0,
        overflow: 'auto',
        padding: 0,
        margin: 0
      }}>
        <Routes>
          {isAdmin ? (
            <>
              <Route path="/" element={<AdminDashboardPage />} />
              <Route path="/admin-dashboard" element={<AdminDashboardPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/monthly-report" element={<MonthlyReportPage />} />
              <Route path="/class-report" element={<ClassReportPage />} />
              <Route path="/individual-report" element={<IndividualReportPage />} />
              <Route path="/export-pdf" element={<ExportPdfPage />} />
              <Route path="/user-management" element={<UserManagementPage />} />
              <Route path="/system-config" element={<SystemConfigPage />} />
              <Route path="/audit-logs" element={<AuditLogsPage />} />
              <Route path="/statistics" element={<StatisticsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </>
          ) : (
            <>
              <Route path="/" element={<HomePage />} />
              <Route path="/home" element={<HomePage />} />
              <Route path="/students" element={<StudentsPage />} />
              <Route path="/turma-details" element={<TurmaDetailsPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/monthly-report" element={<MonthlyReportPage />} />
              <Route path="/class-report" element={<ClassReportPage />} />
              <Route path="/individual-report" element={<IndividualReportPage />} />
              <Route path="/export-pdf" element={<ExportPdfPage />} />
              <Route path="/qr-generator" element={<QrGeneratorPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </>
          )}
        </Routes>
      </main>
      
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-item">
            <span className="footer-icon">📍</span>
            <span>Rua das Flores, 123 - Centro - São Paulo/SP - CEP: 01234-567</span>
          </div>
          <div className="footer-item">
            <span className="footer-icon">📱</span>
            <span>(11) 99999-8888</span>
          </div>
          <div className="footer-item">
            <span className="footer-icon">☎️</span>
            <span>(11) 3333-4444</span>
          </div>
        </div>
      </footer>
      
      {showLogoutConfirm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            textAlign: 'center',
            minWidth: '300px'
          }}>
            <h3 style={{margin: '0 0 20px 0', color: '#333'}}>Confirmar Saída</h3>
            <p style={{margin: '0 0 25px 0', color: '#666'}}>Deseja sair da conta?</p>
            <div style={{display: 'flex', gap: '15px', justifyContent: 'center'}}>
              <button 
                onClick={() => {
                  setIsLoggedIn(false);
                  setIsAdmin(false);
                  setShowLogoutConfirm(false);
                }}
                style={{
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Sair
              </button>
              <button 
                onClick={() => setShowLogoutConfirm(false)}
                style={{
                  backgroundColor: '#6c757d',
                  color: 'white',
                  border: 'none',
                  padding: '10px 20px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}



function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;