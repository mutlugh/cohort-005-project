const rule = {
  meta: {
    type: "problem",
    docs: {
      description: "Disallow dynamic strings passed to Drizzle sql.raw",
    },
    schema: [],
    messages: {
      dynamicSqlRaw:
        "Pass only a static string to sql.raw; use parameterized sql`...` for dynamic values.",
    },
  },
  create(context) {
    return {
      CallExpression(node) {
        const { callee, arguments: callArguments } = node;
        if (
          callee.type !== "MemberExpression" ||
          callee.computed ||
          callee.object.type !== "Identifier" ||
          callee.object.name !== "sql" ||
          callee.property.type !== "Identifier" ||
          callee.property.name !== "raw"
        ) {
          return;
        }

        const [argument] = callArguments;
        if (!argument || argument.type === "SpreadElement") return;

        const isStaticString =
          argument.type === "StringLiteral" ||
          (argument.type === "TemplateLiteral" &&
            argument.expressions.length === 0);

        if (!isStaticString) {
          context.report({ node: argument, messageId: "dynamicSqlRaw" });
        }
      },
    };
  },
};

export default {
  meta: { name: "oxlint-plugin-sql-raw" },
  rules: { "no-dynamic-sql-raw": rule },
};
