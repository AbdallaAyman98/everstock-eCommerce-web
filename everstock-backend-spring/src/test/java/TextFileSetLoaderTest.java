//import org.example.utilities.Logger;
//import org.example.utilities.TextFileSetLoader;
//import org.junit.Test;
//
//import java.util.Set;
//
//import static org.junit.Assert.assertTrue;
//
//
//public class TextFileSetLoaderTest {
//
//    private final TextFileSetLoader loader = new TextFileSetLoader();
//
//    @Test
//    public void shouldLoadFileIntoSet() throws Exception {
//        Set<String> reservedUsernameSet = loader.load("/security/reserved-usernames.txt");
//        Set<String> disposableDomainSet = loader.load("/security/disposable-email-domains.txt");
//        assertTrue(!disposableDomainSet.isEmpty());
//        assertTrue(reservedUsernameSet.contains("admin"));
//        Logger.info("Passed Assertions - Loading Files into Sets");
//
//    }
//}