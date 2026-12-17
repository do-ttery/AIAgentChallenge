import { describe, it, expect } from "vitest";

import { formatPhone, isValidPhone, maskPhone } from "./phone.js";

describe("formatPhone — 정상 케이스", () => {
  it("숫자 11자리 → 010-1234-5678", () => {
    expect(formatPhone("01012345678")).toBe("010-1234-5678");
  });

  it("입력 중(7자리) → 010-1234", () => {
    expect(formatPhone("0101234")).toBe("010-1234");
  });

  it("하이픈·공백이 섞여 들어와도 숫자만 남겨 다시 포맷", () => {
    expect(formatPhone("010 1234-5678")).toBe("010-1234-5678");
  });
});

describe("formatPhone — 빈 값·기본값", () => {
  it("빈 문자열 → 빈 문자열", () => {
    expect(formatPhone("")).toBe("");
  });

  it("undefined → 빈 문자열", () => {
    expect(formatPhone(undefined)).toBe("");
  });
});

describe("formatPhone — 경계값", () => {
  it("3자리 → 하이픈 없이 010", () => {
    expect(formatPhone("010")).toBe("010");
  });

  it("4자리 → 010-1", () => {
    expect(formatPhone("0101")).toBe("010-1");
  });

  it("12자리 이상은 11자리에서 자른다", () => {
    expect(formatPhone("010123456789")).toBe("010-1234-5678");
  });
});

describe("formatPhone — 실패 케이스", () => {
  it("숫자가 아닌 문자는 버린다", () => {
    expect(formatPhone("abc010가나1234")).toBe("010-1234");
  });
});

describe("isValidPhone — 정상 케이스", () => {
  it("010 + 8자리 → true", () => {
    expect(isValidPhone("010-1234-5678")).toBe(true);
  });

  it("하이픈 없이도 → true", () => {
    expect(isValidPhone("01012345678")).toBe(true);
  });
});

describe("isValidPhone — 빈 값·기본값", () => {
  it("빈 문자열 → false", () => {
    expect(isValidPhone("")).toBe(false);
  });

  it("undefined → false", () => {
    expect(isValidPhone(undefined)).toBe(false);
  });
});

describe("isValidPhone — 경계값", () => {
  it("10자리(010-123-4567) → false", () => {
    expect(isValidPhone("0101234567")).toBe(false);
  });

  it("12자리 → false", () => {
    expect(isValidPhone("010123456789")).toBe(false);
  });
});

describe("isValidPhone — 실패 케이스", () => {
  it("010이 아닌 번호(011) → false", () => {
    expect(isValidPhone("01112345678")).toBe(false);
  });

  it("유선 번호(02) → false", () => {
    expect(isValidPhone("0212345678")).toBe(false);
  });
});

describe("maskPhone — 정상 케이스", () => {
  it("가운데 4자리를 가린다", () => {
    expect(maskPhone("01012345678")).toBe("010-****-5678");
  });
});

describe("maskPhone — 빈 값·기본값", () => {
  it("빈 문자열 → 빈 문자열", () => {
    expect(maskPhone("")).toBe("");
  });
});

describe("maskPhone — 경계값", () => {
  it("하이픈 포함 입력도 같은 결과", () => {
    expect(maskPhone("010-1234-5678")).toBe("010-****-5678");
  });
});

describe("maskPhone — 실패 케이스", () => {
  it("유효하지 않은 번호는 가리지 않고 빈 문자열", () => {
    expect(maskPhone("0101234")).toBe("");
  });
});
