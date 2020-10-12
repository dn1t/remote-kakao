interface KakaoLink {
  link_ver: string;
  template_id: string | number;
  template_args: any;
}

const send = (type: string, response: string) => {
  return { type, response };
};

export { send, KakaoLink };
