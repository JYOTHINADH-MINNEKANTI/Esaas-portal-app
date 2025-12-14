export interface AuthorizeDTO {
    appName: string;
    resourceName: string;
    context?: { [key: string]: any };
}
