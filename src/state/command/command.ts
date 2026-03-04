export abstract class UndoableCommand {
  public abstract execute(): void;
  public abstract undo(): void;
}
