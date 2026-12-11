package jamels.exception;

public final class ContactPatterns {

    /** Empty value is left for @NotBlank. Otherwise a letter, then letters, spaces, apostrophes, periods, or hyphens. */
    public static final String PERSON_NAME = "^$|^\\p{L}[\\p{L} '.\\-]{0,99}$";

    /** Empty value is left for @NotBlank. At least 7 characters, digits and spaces, optional leading plus. */
    public static final String PHONE = "^$|^\\+?[0-9][0-9 ]{6,30}$";

    private ContactPatterns() {
    }
}
