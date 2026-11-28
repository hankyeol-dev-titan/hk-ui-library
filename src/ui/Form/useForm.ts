import { useRef, useState, type FormEvent } from 'react';
import type { FormErrors, FormRules } from '../../types/hooks/Form';

/**
 * 입력 상태와 검증을 관리하는 작은 훅.
 *
 * 검증 시점
 * - 한 번 입력한 칸은 포커스를 벗어날 때 검사한다.
 * - 오류가 난 칸은 입력할 때마다 바로 다시 검사한다.
 * - 제출할 때는 모든 칸을 검사하고, 첫 오류 칸으로 포커스를 옮긴다.
 *
 * 포커스 이동은 input의 name 속성으로 찾으므로 필드 이름과 name을 같게 둔다.
 */
export function useForm<T extends Record<string, unknown>>(initial: T, rules: FormRules<T>) {
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const edited = useRef(new Set<keyof T>());

  const check = <K extends keyof T>(name: K, all: T): string => rules[name]?.(all[name], all) ?? '';

  const setValue = <K extends keyof T>(name: K, value: T[K], validateNow = false) => {
    const next = { ...values, [name]: value };
    setValues(next);
    edited.current.add(name);
    if (validateNow || errors[name]) {
      setErrors((current) => ({ ...current, [name]: check(name, next) }));
    }
  };

  const onBlur = (name: keyof T) => {
    if (!edited.current.has(name)) return;
    setErrors((current) => ({ ...current, [name]: check(name, values) }));
  };

  const handleSubmit = (onValid: (values: T) => void) => (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const next: FormErrors<T> = {};
    let first: keyof T | undefined;

    (Object.keys(rules) as Array<keyof T>).forEach((name) => {
      const message = check(name, values);
      if (message) {
        next[name] = message;
        first ??= name;
      }
    });

    setErrors(next);
    if (first !== undefined) {
      const el = form.elements.namedItem(String(first));
      if (el instanceof HTMLElement) el.focus();
      return;
    }
    onValid(values);
  };

  const reset = () => {
    setValues(initial);
    setErrors({});
    edited.current.clear();
  };

  return { values, errors, setValue, onBlur, handleSubmit, reset };
}
