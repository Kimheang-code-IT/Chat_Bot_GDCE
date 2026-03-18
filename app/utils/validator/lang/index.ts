import type { LangTypes } from "../types";

type LocaleMessages = Record<string, string | Record<string, string>>;

const en: LocaleMessages = {
  def: "The :attribute field is invalid.",
  accepted: "The :attribute must be accepted.",
  after: "The :attribute must be a date after :after.",
  after_or_equal:
    "The :attribute must be a date after or equal to :after_or_equal.",
  alpha: "The :attribute may only contain letters.",
  alpha_dash: "The :attribute may only contain letters, numbers, and dashes.",
  alpha_num: "The :attribute may only contain letters and numbers.",
  array: "The :attribute must be an array.",
  before: "The :attribute must be a date before :before.",
  before_or_equal:
    "The :attribute must be a date before or equal to :before_or_equal.",
  between: {
    numeric: "The :attribute must be between :min and :max.",
    string: "The :attribute must be between :min and :max characters.",
    array: "The :attribute must have between :min and :max items.",
  },
  boolean: "The :attribute field must be true or false.",
  confirmed: "The :attribute confirmation does not match.",
  date: "The :attribute is not a valid date.",
  different: "The :attribute and :other must be different.",
  digits: "The :attribute must be :digits digits.",
  digits_between: "The :attribute must be between :min and :max digits.",
  email: "The :attribute must be a valid email address.",
  hex: "The :attribute field should be a hexadecimal color.",
  in: "The selected :attribute is invalid.",
  integer: "The :attribute must be an integer.",
  ip: "The :attribute must be a valid IP address.",
  ipv4: "The :attribute must be a valid IPv4 address.",
  ipv6: "The :attribute must be a valid IPv6 address.",
  max: {
    numeric: "The :attribute may not be greater than :max.",
    string: "The :attribute may not be greater than :max characters.",
    array: "The :attribute may not have more than :max items.",
  },
  min: {
    numeric: "The :attribute must be at least :min.",
    string: "The :attribute must be at least :min characters.",
    array: "The :attribute must have at least :min items.",
  },
  not_in: "The selected :attribute is invalid.",
  numeric: "The :attribute must be a number.",
  password: "The :attribute is incorrect.",
  present: "The :attribute field must be present.",
  regex: "The :attribute format is invalid.",
  required: "The :attribute field is required.",
  required_if: "The :attribute field is required when :other is :value.",
  required_unless:
    "The :attribute field is required unless :other is in :values.",
  required_with: "The :attribute field is required when :field is present.",
  required_with_all:
    "The :attribute field is required when :fields are present.",
  required_without:
    "The :attribute field is required when :field is not present.",
  required_without_all:
    "The :attribute field is required when none of :fields are present.",
  same: "The :attribute and :same must match.",
  size: {
    numeric: "The :attribute must be :size.",
    string: "The :attribute must be :size characters.",
    array: "The :attribute must contain :size items.",
  },
  sometimes: "",
  string: "The :attribute must be a string.",
  url: "The :attribute format is invalid.",
  attributes: {},
};

const km: LocaleMessages = {
  def: ":attribute មិនត្រឹមត្រូវ។",
  accepted: ":attribute ត្រូវតែទទួលយក។",
  after: ":attribute ត្រូវតែជាកាលបរិច្ឆេទក្រោយ :after។",
  after_or_equal: ":attribute ត្រូវតែជាកាលបរិច្ឆេទក្រោយ ឬស្មើ :after_or_equal។",
  alpha: ":attribute អាចមានតែអក្សរប៉ុណ្ណោះ។",
  alpha_dash: ":attribute អាចមានតែអក្សរ លេខ និងចំណុចប្រទាក់ (-) ប៉ុណ្ណោះ។",
  alpha_num: ":attribute អាចមានតែអក្សរ និងលេខប៉ុណ្ណោះ។",
  array: ":attribute ត្រូវតែជាអារ៉េ។",
  before: ":attribute ត្រូវតែជាកាលបរិច្ឆេទមុន :before។",
  before_or_equal: ":attribute ត្រូវតែជាកាលបរិច្ឆេទមុន ឬស្មើ :before_or_equal។",
  between: {
    numeric: ":attribute ត្រូវតែស្ថិតនៅចន្លោះ :min និង :max។",
    string: ":attribute ត្រូវតែស្ថិតនៅចន្លោះ :min ទៅ :max តួអក្សរ។",
    array: ":attribute ត្រូវតែមានចន្លោះ :min ទៅ :max ធាតុ។",
  },
  boolean: ":attribute ត្រូវតែជា true ឬ false។",
  confirmed: "ការបញ្ជាក់ :attribute មិនត្រូវគ្នា។",
  date: ":attribute មិនមែនជាកាលបរិច្ឆេទត្រឹមត្រូវ។",
  different: ":attribute និង :other ត្រូវតែខុសគ្នា។",
  digits: ":attribute ត្រូវតែជាលេខ :digits ខ្ទង់។",
  digits_between: ":attribute ត្រូវតែស្ថិតនៅចន្លោះ :min ទៅ :max ខ្ទង់។",
  email: ":attribute ត្រូវតែជាអ៊ីមែលត្រឹមត្រូវ។",
  hex: ":attribute ត្រូវតែជាពណ៌ hexadecimal។",
  in: ":attribute ដែលបានជ្រើសមិនត្រឹមត្រូវ។",
  integer: ":attribute ត្រូវតែជាចំនួនគត់។",
  ip: ":attribute ត្រូវតែជា IP address ត្រឹមត្រូវ។",
  ipv4: ":attribute ត្រូវតែជា IPv4 address ត្រឹមត្រូវ។",
  ipv6: ":attribute ត្រូវតែជា IPv6 address ត្រឹមត្រូវ។",
  max: {
    numeric: ":attribute មិនអាចធំជាង :max។",
    string: ":attribute មិនអាចលើសពី :max តួអក្សរ។",
    array: ":attribute មិនអាចមានលើសពី :max ធាតុ។",
  },
  min: {
    numeric: ":attribute ត្រូវតែមានយ៉ាងហោចណាស់ :min។",
    string: ":attribute ត្រូវតែមានយ៉ាងហោចណាស់ :min តួអក្សរ។",
    array: ":attribute ត្រូវតែមានយ៉ាងហោចណាស់ :min ធាតុ។",
  },
  not_in: ":attribute ដែលបានជ្រើសមិនត្រឹមត្រូវ។",
  numeric: ":attribute ត្រូវតែជាលេខ។",
  password: ":attribute មិនត្រឹមត្រូវ។",
  present: ":attribute ត្រូវតែមាននៅក្នុងទម្រង់ប្រគល់ជូន។",
  regex: "ទម្រង់ :attribute មិនត្រឹមត្រូវ។",
  required: ":attribute មិនអាចទទេ។",
  required_if: ":attribute ត្រូវការ នៅពេល :other គឺ :value។",
  required_unless: ":attribute ត្រូវការ លុះត្រាតែ :other ស្ថិតក្នុង :values។",
  required_with: ":attribute ត្រូវការ នៅពេល :field មាន។",
  required_with_all: ":attribute ត្រូវការ នៅពេល :fields មាន។",
  required_without: ":attribute ត្រូវការ នៅពេល :field គ្មាន។",
  required_without_all: ":attribute ត្រូវការ នៅពេល :fields គ្មាន។",
  same: ":attribute និង :same ត្រូវតែដូចគ្នា។",
  size: {
    numeric: ":attribute ត្រូវតែជា :size។",
    string: ":attribute ត្រូវតែជា :size តួអក្សរ។",
    array: ":attribute ត្រូវតែមាន :size ធាតុ។",
  },
  sometimes: "",
  string: ":attribute ត្រូវតែជាអក្សរ។",
  url: "ទម្រង់ :attribute មិនត្រឹមត្រូវ។",
  attributes: {},
};

const locales: Record<LangTypes, LocaleMessages> = { en, km };

export default locales;
