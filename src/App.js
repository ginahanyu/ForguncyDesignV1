import React, { useState } from 'react';
import { Layout, Menu } from 'antd';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import {
  AppstoreOutlined,
  PlayCircleOutlined,
  SettingOutlined
} from '@ant-design/icons';
import './App.css';

const { Header, Sider, Content } = Layout;

// 页面组件
const DesignPage = () => (
  <div className="page-content">
    <h1 className="page-title">Design</h1>
    <p className="page-description">设计相关的原型功能集合</p>
    <div>
      <h3>Design 功能模块</h3>
      <p>这里将包含各种设计相关的原型功能...</p>
    </div>
  </div>
);

const RuntimePage = () => (
  <div className="page-content">
    <h1 className="page-title">Runtime</h1>
    <p className="page-description">运行时相关的原型功能集合</p>
    <div>
      <h3>Runtime 功能模块</h3>
      <p>这里将包含各种运行时相关的原型功能...</p>
    </div>
  </div>
);

const RadioGroupCellSupportCellStylePage = () => {
  const [elementState, setElementState] = useState('normal');
  const [interactionState, setInteractionState] = useState('normal');
  const [transition, setTransition] = useState('immediate');
  const [activeTab, setActiveTab] = useState('color');

  return (
    <div className="radio-group-page">
      <div className="style-editor">
        {/* 标题栏 */}
        <div className="editor-header">
          <div className="editor-title">Cell Style Settings</div>
          <button className="close-button" onClick={() => window.history.back()}>
            ✕
          </button>
        </div>

        <div className="editor-content">
          {/* 第一行：Name 和 Element */}
          <div className="editor-row">
          <div className="editor-section">
            <div className="field-row">
              <label className="field-label">Name</label>
              <input
                type="text"
                className="text-input"
                placeholder="输入样式名称"
                defaultValue="RadioGroupCellStyle"
              />
            </div>
          </div>

          <div className="editor-section">
            <div className="field-row">
              <label className="field-label">Elements</label>
              <select
                className="select-input"
                value={elementState}
                onChange={(e) => setElementState(e.target.value)}
              >
                <option value="normal">Normal</option>
                <option value="selected">Selected</option>
              </select>
            </div>
          </div>
        </div>

        {/* 第二行：State 和 Set Transition */}
        <div className="editor-row">
          <div className="editor-section">
            <div className="field-row">
              <label className="field-label">State</label>
              <div className="radio-group">
                <button
                  className={`radio-button ${interactionState === 'normal' ? 'active' : ''}`}
                  onClick={() => setInteractionState('normal')}
                >
                  Normal
                </button>
                <button
                  className={`radio-button ${interactionState === 'hover' ? 'active' : ''}`}
                  onClick={() => setInteractionState('hover')}
                >
                  Hover
                </button>
              </div>
            </div>
          </div>

          <div className="editor-section">
            <div className="field-row">
              <label className="field-label">Set Transition</label>
              <select
                className="select-input"
                value={transition}
                onChange={(e) => setTransition(e.target.value)}
              >
                <option value="immediate">immediate</option>
                <option value="0.15s">0.15s</option>
              </select>
            </div>
          </div>
        </div>

        {/* 第三部分：Tab选项卡 */}
        <div className="editor-tabs">
          <div className="tab-header">
            {['Color', 'Border', 'BorderRadius', 'Border Shadow', 'Other'].map((tab) => (
              <button
                key={tab}
                className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="tab-content">
            {activeTab === 'Color' && (
              <div className="color-panel">
                <div className="color-section">
                  <label>Background Color</label>
                  <div className="color-input-group">
                    <input type="color" className="color-picker" defaultValue="#ffffff" />
                    <input type="text" className="color-text" defaultValue="#ffffff" />
                  </div>
                </div>
                <div className="color-section">
                  <label>Text Color</label>
                  <div className="color-input-group">
                    <input type="color" className="color-picker" defaultValue="#000000" />
                    <input type="text" className="color-text" defaultValue="#000000" />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Border' && (
              <div className="border-panel">
                <div className="border-section">
                  <label>Border Width</label>
                  <input type="number" className="number-input" defaultValue="1" min="0" />
                </div>
                <div className="border-section">
                  <label>Border Style</label>
                  <select className="select-input">
                    <option value="solid">Solid</option>
                    <option value="dashed">Dashed</option>
                    <option value="dotted">Dotted</option>
                    <option value="none">None</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'BorderRadius' && (
              <div className="border-radius-panel">
                <div className="radius-section">
                  <label>Border Radius</label>
                  <input type="number" className="number-input" defaultValue="4" min="0" />
                </div>
              </div>
            )}

            {activeTab === 'Border Shadow' && (
              <div className="shadow-panel">
                <div className="shadow-section">
                  <label>Shadow X</label>
                  <input type="number" className="number-input" defaultValue="0" />
                </div>
                <div className="shadow-section">
                  <label>Shadow Y</label>
                  <input type="number" className="number-input" defaultValue="2" />
                </div>
                <div className="shadow-section">
                  <label>Blur</label>
                  <input type="number" className="number-input" defaultValue="4" />
                </div>
              </div>
            )}

            {activeTab === 'Other' && (
              <div className="other-panel">
                <div className="other-section">
                  <label>Opacity</label>
                  <input type="range" className="range-input" min="0" max="100" defaultValue="100" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 第四部分：Preview */}
        <div className="preview-section">
          <h3>Preview</h3>
          <div className="preview-container">
            <div className="radio-group-preview">
              <button className="radio-button-preview">
                Option 1
              </button>
              <button className="radio-button-preview active">
                Option 2
              </button>
              <button className="radio-button-preview">
                Option 3
              </button>
            </div>
          </div>
        </div>

        {/* 底部栏 */}
        <div className="editor-footer">
          <div className="footer-buttons">
            <button className="footer-button cancel-button" onClick={() => window.history.back()}>
              Cancel
            </button>
            <button className="footer-button ok-button">
              OK
            </button>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

// MobileQueryDialog 页面组件
const MobileQueryDialogPage = () => {
  const [conditions, setConditions] = useState([
    { id: 1, column: '', operator: 'equal', value: '' },
    { id: 2, column: '', operator: 'equal', value: '' }
  ]);
  const [matchType, setMatchType] = useState('all');
  const [showDialog, setShowDialog] = useState(true);

  const columns = ['ID', 'Name', 'Email', 'Phone', 'Address', 'Status', 'CreateTime'];
  const operators = [
    { value: 'equal', label: 'Equal to' },
    { value: 'notEqual', label: 'Not equal to' },
    { value: 'contains', label: 'Contains' },
    { value: 'notContains', label: 'Not contains' },
    { value: 'startsWith', label: 'Starts with' },
    { value: 'endsWith', label: 'Ends with' },
    { value: 'greaterThan', label: 'Greater than' },
    { value: 'lessThan', label: 'Less than' },
    { value: 'isEmpty', label: 'Is empty' },
    { value: 'isNotEmpty', label: 'Is not empty' }
  ];

  const addCondition = () => {
    const newId = Math.max(...conditions.map(c => c.id)) + 1;
    setConditions([...conditions, { id: newId, column: '', operator: 'equal', value: '' }]);
  };

  const removeCondition = (id) => {
    if (conditions.length > 1) {
      setConditions(conditions.filter(c => c.id !== id));
    }
  };

  const updateCondition = (id, field, value) => {
    setConditions(conditions.map(c =>
      c.id === id ? { ...c, [field]: value } : c
    ));
  };

  const clearAllConditions = () => {
    setConditions([
      { id: 1, column: '', operator: 'equal', value: '' }
    ]);
  };

  return (
    <div className="mobile-query-page">
      <h1 className="page-title">MobileQueryDialog</h1>
      <p className="page-description">移动端查询条件对话框原型</p>

      {/* 手机模拟器框架 */}
      <div className="phone-simulator">
        <div className="phone-notch"></div>
        <div className="phone-screen">
          {/* 模拟的页面背景 */}
          <div className="phone-content">
            <div className="mock-header">数据列表</div>
            <div className="mock-list">
              <div className="mock-item"></div>
              <div className="mock-item"></div>
              <div className="mock-item"></div>
            </div>
          </div>

          {/* 对话框遮罩层 */}
          {showDialog && (
            <div className="mobile-dialog-overlay">
              <div className="mobile-query-dialog">
                {/* 对话框标题栏 */}
                <div className="mobile-dialog-header">
                  <span className="mobile-dialog-title">Custom Query</span>
                  <button
                    className="mobile-dialog-close"
                    onClick={() => setShowDialog(false)}
                  >
                    ×
                  </button>
                </div>

                {/* 工具栏 */}
                <div className="mobile-dialog-toolbar">
                  <button className="mobile-add-btn" onClick={addCondition}>
                    Add Condition
                  </button>
                  <select
                    className="mobile-match-select"
                    value={matchType}
                    onChange={(e) => setMatchType(e.target.value)}
                  >
                    <option value="all">Meet all</option>
                    <option value="any">Meet any</option>
                  </select>
                </div>

                {/* 条件列表 */}
                <div className="mobile-conditions-list">
                  {conditions.map((condition, index) => (
                    <div key={condition.id} className="mobile-condition-card">
                      <div className="mobile-condition-header">
                        <span className="condition-number">Condition {index + 1}</span>
                        <button
                          className="mobile-delete-btn"
                          onClick={() => removeCondition(condition.id)}
                          disabled={conditions.length === 1}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                          </svg>
                        </button>
                      </div>
                      <div className="mobile-condition-row">
                        <label>Column</label>
                        <select
                          className="mobile-select"
                          value={condition.column}
                          onChange={(e) => updateCondition(condition.id, 'column', e.target.value)}
                        >
                          <option value="">Select column...</option>
                          {columns.map(col => (
                            <option key={col} value={col}>{col}</option>
                          ))}
                        </select>
                      </div>
                      <div className="mobile-condition-row">
                        <label>Operator</label>
                        <select
                          className="mobile-select"
                          value={condition.operator}
                          onChange={(e) => updateCondition(condition.id, 'operator', e.target.value)}
                        >
                          {operators.map(op => (
                            <option key={op.value} value={op.value}>{op.label}</option>
                          ))}
                        </select>
                      </div>
                      <div className="mobile-condition-row">
                        <label>Value</label>
                        <input
                          type="text"
                          className="mobile-input"
                          placeholder="Enter value..."
                          value={condition.value}
                          onChange={(e) => updateCondition(condition.id, 'value', e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* 底部按钮 */}
                <div className="mobile-dialog-footer">
                  <button className="mobile-clear-btn" onClick={clearAllConditions}>
                    Clear all conditions
                  </button>
                  <div className="mobile-footer-right">
                    <button className="mobile-ok-btn" onClick={() => setShowDialog(false)}>
                      OK
                    </button>
                    <button className="mobile-cancel-btn" onClick={() => setShowDialog(false)}>
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="phone-home-indicator"></div>
      </div>

      {/* 重新显示对话框按钮 */}
      {!showDialog && (
        <button
          className="show-dialog-btn"
          onClick={() => setShowDialog(true)}
        >
          Show Query Dialog
        </button>
      )}
    </div>
  );
};

// 导航菜单项配置
const menuItems = [
  {
    key: 'design',
    icon: <AppstoreOutlined />,
    label: 'Design',
    children: []
  },
  {
    key: 'runtime',
    icon: <PlayCircleOutlined />,
    label: 'Runtime',
    children: [
      {
        key: 'runtime/radio-group-cell-style',
        label: 'RadioGroupCellSupportCellStyle'
      },
      {
        key: 'runtime/mobile-query-dialog',
        label: 'MobileQueryDialog'
      }
    ]
  }
];

// 导航组件
function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  // 获取当前选中的菜单项
  const getSelectedKey = () => {
    const path = location.pathname.substring(1); // 移除开头的 '/'
    return path || 'design';
  };

  // 处理菜单点击
  const handleMenuClick = ({ key }) => {
    if (key.includes('/')) {
      navigate(`/${key}`);
    } else {
      navigate(`/${key}`);
    }
  };

  return (
    <Layout className="app-layout">
      <Header className="header">
        <div className="header-title">
          原型设计中心
        </div>
        <div style={{ color: 'white' }}>
          Prototype Design Hub
        </div>
      </Header>
      <Layout className="content-layout">
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          width={250}
          className="sidebar"
        >
          <Menu
            mode="inline"
            selectedKeys={[getSelectedKey()]}
            items={menuItems}
            onClick={handleMenuClick}
            className="sidebar-menu"
          />
        </Sider>
        <Content className="main-content">
          <Routes>
            <Route path="/" element={<DesignPage />} />
            <Route path="/design" element={<DesignPage />} />
            <Route path="/runtime" element={<RuntimePage />} />
            <Route path="/runtime/radio-group-cell-style" element={<RadioGroupCellSupportCellStylePage />} />
            <Route path="/runtime/mobile-query-dialog" element={<MobileQueryDialogPage />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
}

function App() {
  return (
    <Router>
      <Navigation />
    </Router>
  );
}

export default App;