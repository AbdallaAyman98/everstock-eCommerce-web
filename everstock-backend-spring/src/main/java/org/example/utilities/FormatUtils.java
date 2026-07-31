package org.example.utilities;

public class FormatUtils {


    private FormatUtils(){}


    public static boolean isFormatEmail(String suspectString){
        return suspectString.matches(
                "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$"
        );
    }



}
