export interface IToken {
  data: string;
  jti:  string;
  iat:  number;
  nbf:  number;
  exp:  number;
  iss:  string;
  aud:  string;
}
