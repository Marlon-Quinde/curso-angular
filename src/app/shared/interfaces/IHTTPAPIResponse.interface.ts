export interface IHTTPAPIResponse<T> {
  success:    boolean;
  data:       T;
  message:    string;
  messageDev: string;
}
