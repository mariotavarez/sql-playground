const SQL_KEYWORDS = [
  'SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT', 'RIGHT', 'INNER', 'OUTER',
  'FULL', 'CROSS', 'ON', 'AND', 'OR', 'NOT', 'IN', 'EXISTS', 'BETWEEN',
  'LIKE', 'IS', 'NULL', 'AS', 'DISTINCT', 'ALL', 'UNION', 'INTERSECT',
  'EXCEPT', 'ORDER', 'BY', 'GROUP', 'HAVING', 'LIMIT', 'OFFSET', 'INSERT',
  'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE', 'DROP',
  'ALTER', 'ADD', 'COLUMN', 'INDEX', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES',
  'UNIQUE', 'DEFAULT', 'NOT NULL', 'CHECK', 'CONSTRAINT', 'CASE', 'WHEN',
  'THEN', 'ELSE', 'END', 'WITH', 'RECURSIVE', 'ASC', 'DESC', 'NULLS',
  'FIRST', 'LAST', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'ROUND',
  'COALESCE', 'CAST', 'INTEGER', 'TEXT', 'REAL', 'BLOB', 'NUMERIC',
  'CURRENT_TIMESTAMP', 'IF', 'REPLACE', 'EXPLAIN', 'ANALYZE',
]

export function formatSQL(sql: string): string {
  let result = sql

  // Uppercase keywords (word boundaries)
  for (const kw of SQL_KEYWORDS) {
    const regex = new RegExp(`\\b${kw}\\b`, 'gi')
    result = result.replace(regex, kw)
  }

  return result
}
