package ru.bisoft.orphan.hibernate;

import org.hibernate.dialect.PostgreSQLDialect;
import org.hibernate.query.common.FetchClauseType;

public class PostgreSQLExtDialect extends PostgreSQLDialect {

	@Override
	public boolean supportsFetchClause(FetchClauseType type) {
		return false;
	}
}
