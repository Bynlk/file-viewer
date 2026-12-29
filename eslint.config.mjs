/**
 * 훅 규칙 검사(0.2.51) — 조기 return 아래에 훅을 두어 React #310 으로 앱이 죽은 일(0.2.49)이 다시 없게 한다.
 * 다른 규칙은 켜지 않는다. @typescript-eslint 플러그인은 소스의 eslint-disable 주석이 가리키는 규칙 이름을 알게 하려고만 싣는다.
 * `npm run lint` — 올리기 전(prepublishOnly)에 함께 돈다.
 */
import reactHooks from "eslint-plugin-react-hooks";
import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";

export default [
    {
        files: ["src/**/*.{ts,tsx}"],
        languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } },
        plugins: { "react-hooks": reactHooks, "@typescript-eslint": tsPlugin },
        linterOptions: { reportUnusedDisableDirectives: "off" },
        rules: { "react-hooks/rules-of-hooks": "error" },
    },
];
