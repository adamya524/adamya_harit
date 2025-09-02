<!-- filepath: src/components/TerminalInterface.vue -->
<template>
  <div class="terminal-container" v-if="showTerminal">
    <div class="terminal-header">
      <div class="terminal-buttons">
        <span class="terminal-button close" @click="closeTerminal"></span>
        <span class="terminal-button minimize"></span>
        <span class="terminal-button maximize"></span>
      </div>
      <div class="terminal-title">cosmic-portfolio:~$</div>
    </div>
    
    <div class="terminal-body">
      <div class="terminal-output">
        <div v-for="line in outputLines" :key="line.id" class="output-line">
          <span class="prompt" v-if="line.type === 'input'">cosmic-portfolio:~$ </span>
          <span :class="line.type">{{ line.text }}</span>
        </div>
      </div>
      
      <div class="terminal-input-line">
        <span class="prompt">cosmic-portfolio:~$ </span>
        <input 
          ref="terminalInput"
          v-model="currentInput"
          @keydown.enter="executeCommand"
          @keydown.tab.prevent="autoComplete"
          class="terminal-input"
          placeholder="Type 'help' for commands..."
        >
        <span class="cursor">|</span>
      </div>
    </div>
  </div>
  
  <!-- Terminal trigger button -->
  <button 
    v-else
    @click="openTerminal"
    class="terminal-trigger"
  >
    <code>&gt;_</code>
  </button>
</template>

<script>
export default {
  name: 'TerminalInterface',
  data() {
    return {
      showTerminal: false,
      currentInput: '',
      outputLines: [
        { id: 1, type: 'system', text: 'Welcome to Cosmic Portfolio Terminal v2.0' },
        { id: 2, type: 'system', text: 'Type "help" to see available commands.' }
      ],
      commands: {
        help: 'Available commands: about, projects, skills, contact, clear, matrix, hack',
        about: 'Navigating to About section...',
        projects: 'Loading project portfolio...',
        skills: 'Displaying technical skills...',
        contact: 'Opening communication channels...',
        clear: 'CLEAR_SCREEN',
        matrix: 'MATRIX_EFFECT',
        hack: 'Access granted. Welcome, Neo.'
      }
    }
  },
  methods: {
    openTerminal() {
      this.showTerminal = true
      this.$nextTick(() => {
        this.$refs.terminalInput?.focus()
      })
    },
    closeTerminal() {
      this.showTerminal = false
    },
    executeCommand() {
      const command = this.currentInput.trim().toLowerCase()
      
      // Add input to output
      this.outputLines.push({
        id: Date.now(),
        type: 'input',
        text: this.currentInput
      })
      
      // Process command
      if (this.commands[command]) {
        if (command === 'clear') {
          this.outputLines = []
        } else if (command === 'matrix') {
          this.startMatrixEffect()
        } else {
          this.outputLines.push({
            id: Date.now() + 1,
            type: 'output',
            text: this.commands[command]
          })
          
          // Navigate if it's a section command
          if (['about', 'projects', 'contact'].includes(command)) {
            setTimeout(() => {
              document.getElementById(command)?.scrollIntoView({ behavior: 'smooth' })
            }, 500)
          }
        }
      } else {
        this.outputLines.push({
          id: Date.now() + 1,
          type: 'error',
          text: `Command not found: ${command}. Type 'help' for available commands.`
        })
      }
      
      this.currentInput = ''
    },
    startMatrixEffect() {
      // Add matrix effect to background
      this.$emit('startMatrix')
      this.outputLines.push({
        id: Date.now() + 1,
        type: 'matrix',
        text: 'Matrix mode activated...'
      })
    }
  }
}
</script>

<style scoped>
.terminal-trigger {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: rgba(0, 0, 0, 0.8);
  border: 1px solid #00ff00;
  color: #00ff00;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
  font-family: 'Courier New', monospace;
  z-index: 1000;
}

.terminal-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 600px;
  height: 400px;
  background: rgba(0, 0, 0, 0.95);
  border: 1px solid #00ff00;
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  z-index: 1000;
  overflow: hidden;
}

.terminal-header {
  background: rgba(0, 0, 0, 0.8);
  padding: 8px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #00ff00;
}

.terminal-buttons {
  display: flex;
  gap: 8px;
  margin-right: 16px;
}

.terminal-button {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  cursor: pointer;
}

.terminal-button.close {
  background: #ff5f56;
}

.terminal-button.minimize {
  background: #ffbd2e;
}

.terminal-button.maximize {
  background: #27ca3f;
}

.terminal-title {
  color: #00ff00;
  font-size: 12px;
}

.terminal-body {
  padding: 16px;
  height: calc(100% - 60px);
  overflow-y: auto;
  color: #00ff00;
}

.terminal-output {
  margin-bottom: 16px;
}

.output-line {
  margin-bottom: 4px;
  font-size: 14px;
}

.prompt {
  color: #00ff00;
}

.system {
  color: #00bfff;
}

.error {
  color: #ff4444;
}

.matrix {
  color: #00ff00;
  animation: matrix-glow 1s infinite;
}

.terminal-input-line {
  display: flex;
  align-items: center;
}

.terminal-input {
  background: transparent;
  border: none;
  color: #00ff00;
  font-family: inherit;
  font-size: 14px;
  outline: none;
  flex: 1;
}

.cursor {
  animation: blink 1s infinite;
  color: #00ff00;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

@keyframes matrix-glow {
  0%, 100% { text-shadow: 0 0 5px #00ff00; }
  50% { text-shadow: 0 0 20px #00ff00, 0 0 30px #00ff00; }
}
</style>