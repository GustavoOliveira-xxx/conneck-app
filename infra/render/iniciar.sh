#!/bin/sh
set -e
if [ ! -s "$PGDATA/PG_VERSION" ]; then
  initdb -U postgres --auth=trust >/dev/null
fi
pg_ctl -D "$PGDATA" -w -l /tmp/postgres.log -o "-c listen_addresses=127.0.0.1 -c shared_buffers=16MB -c max_connections=20 -c work_mem=2MB -c maintenance_work_mem=16MB" start >/dev/null
psql -q -U postgres -h 127.0.0.1 -v ON_ERROR_STOP=1 <<SQL
select 'create role conneck login password ''conneck'' createrole' where not exists (select 1 from pg_roles where rolname = 'conneck')\gexec
select 'create role conneck_app login password ''conneck_app''' where not exists (select 1 from pg_roles where rolname = 'conneck_app')\gexec
select 'create database conneck owner conneck' where not exists (select 1 from pg_database where datname = 'conneck')\gexec
SQL
exec java $JAVA_OPTS -jar /app/app.jar
