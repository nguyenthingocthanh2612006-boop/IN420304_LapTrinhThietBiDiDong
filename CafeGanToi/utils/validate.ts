interface BookingForm {
  name: string;
  phone: string;
  when: Date;
}

export interface BookingErrors {
  name?: string;
  phone?: string;
  when?: string;
}

export function validateBooking({ name, phone, when }: BookingForm): BookingErrors {
  const errors: BookingErrors = {};

  if (!name.trim()) errors.name = 'Vui lòng nhập họ tên';
  else if (name.trim().length < 2) errors.name = 'Họ tên quá ngắn';

  if (!/^0\d{9}$/.test(phone)) errors.phone = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0';

  if (when.getTime() < Date.now() - 60000) errors.when = 'Thời gian phải ở tương lai';

  return errors;
}
