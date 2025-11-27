import { useState } from "react";

// 型をインポートする
import type { FormEvent } from "react";

type Props = {
  onSubmit: (title: string) => void;
  initialTitle?: string;
  submitLabel?: string;
};

function TodoForm({
  onSubmit,
  initialTitle = "",
  submitLabel = "追加",
}: Props) {
  const [title, setTitle] = useState(initialTitle);
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (!title.trim()) {
      setError("ToDoを入力してください。");
      return;
    }

    if (title.trim().length > 50) {
      setError("ToDoは50文字以内で入力してください。");
      return;
    }

    onSubmit(title);
    setTitle("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* JSX に JavaScript の式を埋め込むときは {} が必須。
      {error && <p>{error}</p>} は "error が truthy なら <p> を返す" という JS の短絡評価を利用している。
      error が空のときは false が返るが、React は false/null/undefined を描画しないため何も表示されない。
      {} を外すと JSX として無効になりエラーになるので注意。 */}

      {/* const styles = { color: "red" };
          <p style={styles}>Hello</p> */}

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        type="text"
        name="title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="ToDoを入力"
        maxLength={50}
      />
      <button type="submit">{submitLabel}</button>
    </form>
  );
}

export default TodoForm;
