// 工作流系统
let workflowViewer = null;

export default {
  id: 'workflowSystem',
  title: '工作流系统',
  render() {
    return `
      <div class="workflow-toolbox">
        <h4>工具</h4>
        <div class="workflow-tool" draggable="true" data-type="task">任务</div>
        <div class="workflow-tool" draggable="true" data-type="decision">决策</div>
        <div class="workflow-tool" draggable="true" data-type="start">开始</div>
        <div class="workflow-tool" draggable="true" data-type="end">结束</div>
      </div>
      <div id="workflow-canvas"></div>
      <div class="form-group">
        <label for="workflowName">工作流名称</label>
        <input type="text" id="workflowName" placeholder="输入工作流名称">
      </div>
      <div class="form-actions">
        <button class="btn btn-secondary" onclick="closeModal()">取消</button>
        <button class="btn btn-primary" onclick="window.saveWorkflow()">保存工作流</button>
        <button class="btn btn-primary" onclick="window.exportWorkflow()">导出工作流</button>
        <button class="btn btn-primary" onclick="window.executeWorkflow()">执行工作流</button>
      </div>
      <div class="workflow-properties" id="workflowProperties" style="display: none;">
        <h4>属性</h4>
        <div id="propertiesContent"></div>
      </div>
      <div id="executionResult" class="result-container" style="display: none;">
        <h4>执行结果</h4>
        <div id="resultContent"></div>
      </div>
    `;
  },
  init() {
    setTimeout(initWorkflowEditor, 100);

    function initWorkflowEditor() {
      const canvas = document.getElementById('workflow-canvas');
      if (!canvas) return;

      workflowViewer = new BpmnJS({ container: canvas });

      const initialDiagram = `<?xml version="1.0" encoding="UTF-8"?>
        <bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL" xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI" xmlns:dc="http://www.omg.org/spec/DD/20100524/DC" xmlns:di="http://www.omg.org/spec/DD/20100524/DI" id="Definitions_1" targetNamespace="http://bpmn.io/schema/bpmn">
          <bpmn:process id="Process_1" isExecutable="false">
            <bpmn:startEvent id="StartEvent_1"><bpmn:outgoing>Flow_1</bpmn:outgoing></bpmn:startEvent>
            <bpmn:task id="Task_1"><bpmn:incoming>Flow_1</bpmn:incoming><bpmn:outgoing>Flow_2</bpmn:outgoing></bpmn:task>
            <bpmn:endEvent id="EndEvent_1"><bpmn:incoming>Flow_2</bpmn:incoming></bpmn:endEvent>
            <bpmn:sequenceFlow id="Flow_1" sourceRef="StartEvent_1" targetRef="Task_1" />
            <bpmn:sequenceFlow id="Flow_2" sourceRef="Task_1" targetRef="EndEvent_1" />
          </bpmn:process>
        </bpmn:definitions>`;

      workflowViewer.importXML(initialDiagram, function(err) {
        if (err) console.error('Failed to import BPMN diagram', err);
      });

      setupWorkflowDragAndDrop();
    }

    function setupWorkflowDragAndDrop() {
      const tools = document.querySelectorAll('.workflow-tool');
      tools.forEach(tool => {
        tool.addEventListener('dragstart', function(e) {
          e.dataTransfer.setData('text/plain', e.target.dataset.type);
        });
      });

      const canvas = document.getElementById('workflow-canvas');
      canvas.addEventListener('dragover', function(e) { e.preventDefault(); });
      canvas.addEventListener('drop', function(e) {
        e.preventDefault();
        const type = e.dataTransfer.getData('text/plain');
        alert(`添加了 ${type} 节点到工作流中。在实际应用中，这里会实现完整的BPMN节点添加逻辑。`);
      });
    }

    window.saveWorkflow = () => {
      const workflowName = document.getElementById('workflowName').value;
      if (!workflowName) {
        alert('请输入工作流名称');
        return;
      }

      if (workflowViewer) {
        workflowViewer.saveXML({ format: true }, function(err, xml) {
          if (err) {
            alert('保存工作流失败');
          } else {
            localStorage.setItem(`workflow_${workflowName}`, xml);
            alert(`工作流 "${workflowName}" 已保存成功！`);
          }
        });
      }
    };

    window.exportWorkflow = () => {
      if (!workflowViewer) return;
      workflowViewer.saveXML({ format: true }, function(err, xml) {
        if (err) {
          alert('导出工作流失败');
        } else {
          const blob = new Blob([xml], { type: 'application/xml' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'workflow.bpmn';
          a.click();
          URL.revokeObjectURL(url);
        }
      });
    };

    window.executeWorkflow = () => {
      document.getElementById('executionResult').style.display = 'block';
      document.getElementById('resultContent').innerHTML = `
        <p>工作流执行中...</p>
        <div class="progress-container">
          <div class="progress-bar" style="width: 0%"></div>
        </div>
        <ul>
          <li>开始事件: 执行中</li>
          <li>任务1: 等待中</li>
          <li>结束事件: 等待中</li>
        </ul>
      `;

      let progress = 0;
      const interval = setInterval(() => {
        progress += 20;
        document.querySelector('.progress-bar').style.width = `${progress}%`;

        if (progress >= 100) {
          clearInterval(interval);
          document.getElementById('resultContent').innerHTML = `
            <p>工作流执行完成！</p>
            <ul>
              <li>开始事件: 已完成</li>
              <li>任务1: 已完成</li>
              <li>结束事件: 已完成</li>
            </ul>
            <p>总执行时间: 5秒</p>
            <p>状态: 成功</p>
          `;
        }
      }, 1000);
    };
  }
};
