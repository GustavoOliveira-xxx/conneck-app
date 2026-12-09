FROM node:22-alpine AS web
WORKDIR /web
COPY apps/web/package.json apps/web/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY apps/web/ ./
RUN npm run build

FROM maven:3.9-eclipse-temurin-21 AS api
WORKDIR /api
COPY apps/api/pom.xml ./
RUN mvn -q -B dependency:go-offline
COPY apps/api/src ./src
COPY --from=web /web/dist ./src/main/resources/static
RUN mvn -q -B package -DskipTests

FROM postgres:16-alpine
COPY --from=eclipse-temurin:21-jre-alpine /opt/java/openjdk /opt/java/openjdk
ENV PATH="/opt/java/openjdk/bin:$PATH" \
    PGDATA=/var/lib/postgresql/data \
    DB_URL=jdbc:postgresql://127.0.0.1:5432/conneck \
    DB_OWNER_USER=conneck \
    DB_OWNER_PASSWORD=conneck \
    DB_APP_USER=conneck_app \
    DB_APP_PASSWORD=conneck_app \
    DB_POOL_SIZE=4 \
    JAVA_OPTS="-Xmx256m -Xss512k -XX:MaxMetaspaceSize=160m -XX:+UseSerialGC" \
    PORT=8080
WORKDIR /app
COPY --from=api /api/target/conneck-api-*.jar app.jar
COPY infra/render/iniciar.sh /app/iniciar.sh
RUN chmod 755 /app/iniciar.sh && mkdir -p "$PGDATA" /var/run/postgresql && chown -R postgres:postgres "$PGDATA" /var/run/postgresql /app
USER postgres
EXPOSE 8080
ENTRYPOINT ["/app/iniciar.sh"]
