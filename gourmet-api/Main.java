public class Main {
    public static void main(String[] args) throws Exception {

        BerlesService service = new BerlesService();

        HttpServer server = new HttpServer(8080, (method, path, body, out) -> {

            if (method.equals("GET") && path.equals("/api/berlesek")) {
                respond(out, 200, Json.listToJson(service.getAll()));
                return;
            }

            if (method.equals("GET") && path.startsWith("/api/berlesek/")) {
                int id = Integer.parseInt(path.substring(15));
                Berles b = service.getById(id);
                if (b == null) respond(out, 404, "Not found");
                else respond(out, 200, Json.toJson(b));
                return;
            }

            if (method.equals("POST") && path.equals("/api/berlesek")) {
                Berles b = Json.toBerles(body);

                String error = service.validate(b);
                if (error != null) {
                    respond(out, 400, error);
                    return;
                }

                Berles saved = service.create(b);
                respond(out, 200, Json.toJson(saved));
                return;
            }

            if (method.equals("DELETE") && path.startsWith("/api/berlesek/")) {
                int id = Integer.parseInt(path.substring(15));
                boolean ok = service.delete(id);
                if (!ok) respond(out, 404, "Not found");
                else respond(out, 204, "");
                return;
            }

            respond(out, 404, "Not found");
        });

        server.start();
    }

    private static void respond(OutputStream out, int status, String body) throws Exception {
        String response =
                "HTTP/1.1 " + status + " OK\r\n" +
                "Content-Type: application/json\r\n" +
                "Content-Length: " + body.length() + "\r\n" +
                "\r\n" +
                body;

        out.write(response.getBytes());
    }
}
