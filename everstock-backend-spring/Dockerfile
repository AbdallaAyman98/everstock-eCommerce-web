FROM eclipse-temurin:21-jre

WORKDIR /app

COPY target/*.jar app.jar

EXPOSE 8081

ENTRYPOINT ["java", "-jar", "app.jar"]





# docker run -d \
#   -p 8081:8081 \
#   -e DB_URL=jdbc:mysql://mysql:3306/everstock \
#   -e DB_USERNAME=root \
#   -e DB_PASSWORD=super-secret \
#   -e JWT_SECRET=very-long-secret \
#   everstock