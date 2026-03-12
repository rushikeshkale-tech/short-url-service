package com.shortlink.service;

import org.springframework.stereotype.Service;

@Service
public class Base62Service {
    private static final String BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    private static final int BASE = 62;

    // Encodes a number to a Base62 string
    public String encode(long value) {
        if (value == 0) {
            return "0";
        }
        StringBuilder sb = new StringBuilder();
        while (value > 0) {
            sb.append(BASE62.charAt((int) (value % BASE)));
            value /= BASE;
        }
        return sb.reverse().toString();
    }

    // Decodes a Base62 string to a number
    public long decode(String str) {
        long value = 0;
        for (char c : str.toCharArray()) {
            value = value * BASE + BASE62.indexOf(c);
        }
        return value;
    }
}
