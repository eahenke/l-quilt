import type { UndoableCommand } from './command';

export class CommandManager {
  private undoStack: UndoableCommand[] = [];
  private redoStack: UndoableCommand[] = [];

  constructor() {}

  executeCommand(command: UndoableCommand) {
    command.execute();
    this.undoStack.push(command);
    this.redoStack = [];
  }

  undoCommand() {
    const command = this.undoStack.pop();
    if (command) {
      command.undo();
      this.redoStack.push(command);
    }
  }

  redoCommand() {
    const command = this.redoStack.pop();
    if (command) {
      command.execute();
      this.undoStack.push(command);
    }
  }
}

export const commandManager = new CommandManager();
