// Dữ liệu Ngân hàng 75 câu hỏi trắc nghiệm & 14 bài tập thực hành Python
// Bao phủ toàn bộ 7 chương giáo trình và các câu đố bẫy đề thi (# ... ?)

window.QUIZ_QUESTIONS = [
  // =========================================================================
  // CHƯƠNG 1: CẤU TRÚC RẼ NHÁNH, ĐIỀU KIỆN, DECIMAL & EXCEPTION (10 CÂU)
  // =========================================================================
  {
    id: "q01",
    chapterId: "ch1-branching",
    difficulty: "Bẫy đề thi",
    question: "Kết quả in ra màn hình của đoạn mã so sánh số thực dưới đây là gì?",
    code: String.raw`print(1.1 + 2.2 == 3.3)`,
    options: [
      "True",
      "False",
      "3.3",
      "Phát sinh lỗi TypeError"
    ],
    correctIndex: 1,
    explanation: "Trong Python, kiểu float biểu diễn số thực theo chuẩn nhị phân IEEE 754 (64-bit). Các số thập phân như 1.1 và 2.2 không thể biểu diễn hữu hạn trong hệ nhị phân nên 1.1 + 2.2 thực chất bằng 3.3000000000000003, khác với 3.3 (3.2999999999999998). Vì vậy phép so sánh == trả về False. Để so sánh số thực chính xác, cần dùng math.isclose() hoặc kiểu Decimal.",
    slideRef: "Chương 1 - Slide Số thực & Decimal (# ... ?)"
  },
  {
    id: "q02",
    chapterId: "ch1-branching",
    difficulty: "Bẫy đề thi",
    question: "Cách khởi tạo nào sau đây giúp biểu diễn chính xác tuyệt đối số thập phân 0.05 bằng thư viện decimal?",
    code: String.raw`from decimal import Decimal
x = Decimal(0.05)
y = Decimal('0.05')`,
    options: [
      "Chỉ x chính xác tuyệt đối vì truyền trực tiếp kiểu số thực float",
      "Chỉ y chính xác tuyệt đối vì truyền dưới dạng chuỗi ký tự '0.05'",
      "Cả x và y đều cho giá trị Decimal('0.05') giống hệt nhau",
      "Cả x và y đều sai vì Decimal chỉ nhận tham số kiểu int"
    ],
    correctIndex: 1,
    explanation: "Khi viết Decimal(0.05), Python tạo số float 0.05 trước (vốn đã mang sai số nhị phân 0.05000000000000000277555756...) rồi mới chuyển nguyên sai số đó sang Decimal. Ngược lại, Decimal('0.05') phân tích trực tiếp từng chữ số thập phân từ chuỗi nên lưu chính xác tuyệt đối 0.05.",
    slideRef: "Chương 1 - Slide Thư viện decimal"
  },
  {
    id: "q03",
    chapterId: "ch1-branching",
    difficulty: "Vận dụng",
    question: "Câu lệnh getcontext().prec = 10 trong module decimal có ý nghĩa gì khi thực hiện phép chia Decimal('1') / Decimal('7')?",
    code: String.raw`from decimal import Decimal, getcontext
getcontext().prec = 10
print(Decimal('1') / Decimal('7'))`,
    options: [
      "Làm tròn kết quả của mọi biến kiểu float thông thường tới 10 chữ số sau dấu phẩy",
      "Giới hạn tổng số chữ số có nghĩa (significant digits) của kết quả phép toán Decimal là 10 chữ số",
      "Luôn thêm 10 chữ số 0 vào sau phần thập phân của mọi đối tượng Decimal",
      "Giới hạn phần nguyên của số Decimal tối đa 10 chữ số"
    ],
    correctIndex: 1,
    explanation: "Thuộc tính getcontext().prec quy định tổng số chữ số có nghĩa (bao gồm cả phần nguyên và phần thập phân) cho kết quả của các phép toán trên đối tượng Decimal. Với Decimal('1') / Decimal('7'), kết quả in ra là 0.1428571429 (đúng 10 chữ số có nghĩa). Lưu ý: nó không ảnh hưởng đến kiểu float mặc định của Python.",
    slideRef: "Chương 1 - Slide Độ chính xác Decimal"
  },
  {
    id: "q04",
    chapterId: "ch1-branching",
    difficulty: "Cơ bản",
    question: "Giá trị của biến c sau khi thực hiện đoạn mã sử dụng toán tử điều kiện 3 ngôi dưới đây là bao nhiêu?",
    code: String.raw`a = 10
b = 10
c = 3 if a != b else 2
print(c)`,
    options: [
      "3",
      "2",
      "10",
      "False"
    ],
    correctIndex: 1,
    explanation: "Cú pháp biểu thức điều kiện 3 ngôi trong Python là: <giá_trị_nếu_đúng> if <điều_kiện> else <giá_trị_nếu_sai>. Do a = 10 và b = 10 nên điều kiện a != b là False, biểu thức trả về giá trị sau else là 2.",
    slideRef: "Chương 1 - Slide Toán tử 3 ngôi (# ... ?)"
  },
  {
    id: "q05",
    chapterId: "ch1-branching",
    difficulty: "Cơ bản",
    question: "Trong Python, từ khóa pass đặt bên trong một nhánh if có tác dụng gì?",
    code: String.raw`x = 15
if x > 10:
    pass
else:
    print("Nhỏ hơn hoặc bằng 10")`,
    options: [
      "Bỏ qua toàn bộ chương trình và kết thúc ngay lập tức",
      "Là lệnh rỗng giữ chỗ (null operation) giúp khối lệnh hợp lệ về cú pháp khi chưa viết nội dung xử lý",
      "Nhảy sang thực hiện nhánh else ngay phía dưới",
      "Tương đương với lệnh break để thoát khỏi cấu trúc if"
    ],
    correctIndex: 1,
    explanation: "Python bắt buộc sau dấu hai chấm (:) của if, for, while, def, class phải có ít nhất một câu lệnh thụt lề. Từ khóa pass là lệnh rỗng (không làm gì cả), dùng để giữ chỗ hợp lệ về mặt cú pháp mà không gây lỗi IndentationError.",
    slideRef: "Chương 1 - Slide Từ khóa pass"
  },
  {
    id: "q06",
    chapterId: "ch1-branching",
    difficulty: "Vận dụng",
    question: "Trong cấu trúc bắt ngoại lệ đầy đủ try - except - else - finally, khối lệnh else và finally được thực thi khi nào?",
    code: String.raw`try:
    x = 10 / 2
except ZeroDivisionError:
    print("A", end=" ")
else:
    print("B", end=" ")
finally:
    print("C")`,
    options: [
      "else chạy khi có lỗi xảy ra; finally chỉ chạy khi không có lỗi",
      "else chạy khi khối try KHÔNG phát sinh ngoại lệ; finally LUÔN LUÔN chạy dù có ngoại lệ hay không",
      "Cả else và finally đều chỉ chạy khi khối try phát sinh ngoại lệ",
      "else luôn luôn chạy; finally chỉ chạy khi except bắt được lỗi"
    ],
    correctIndex: 1,
    explanation: "Trong cấu trúc try-except-else-finally: khối else chỉ thực thi nếu toàn bộ khối try chạy thành công không sinh lỗi (in ra 'B'); khối finally luôn luôn được thực thi cuối cùng để giải phóng tài nguyên dù có lỗi hay không (in ra 'C'). Kết quả đoạn mã là: B C.",
    slideRef: "Chương 1 - Slide Xử lý ngoại lệ try-except-else-finally"
  },
  {
    id: "q07",
    chapterId: "ch1-branching",
    difficulty: "Cơ bản",
    question: "Từ khóa nào được dùng để chủ động phát sinh (ném ra) một ngoại lệ khi dữ liệu đầu vào vi phạm điều kiện logic của bài toán?",
    code: String.raw`tuoi = -5
if tuoi < 0:
    ______ ValueError("Tuổi không được là số âm!")`,
    options: [
      "throw",
      "except",
      "raise",
      "assert_error"
    ],
    correctIndex: 2,
    explanation: "Trong Python, từ khóa raise dùng để chủ động ném ra một đối tượng ngoại lệ (ví dụ: raise ValueError('...')). Từ khóa throw là của C++/Java/JavaScript, không tồn tại trong Python.",
    slideRef: "Chương 1 - Slide Phát sinh ngoại lệ với raise"
  },
  {
    id: "q08",
    chapterId: "ch1-branching",
    difficulty: "Bẫy đề thi",
    question: "Đoạn mã sau in ra kết quả gì khi thực thi?",
    code: String.raw`try:
    num = int("12.5")
    res = 100 / num
except ZeroDivisionError:
    print("Lỗi chia 0")
except ValueError:
    print("Lỗi ép kiểu")
except Exception:
    print("Lỗi khác")`,
    options: [
      "Lỗi chia 0",
      "Lỗi ép kiểu",
      "Lỗi khác",
      "Không báo lỗi, num nhận giá trị 12"
    ],
    correctIndex: 1,
    explanation: "Hàm int() khi nhận chuỗi chứa dấu chấm thập phân '12.5' không thể ép trực tiếp sang số nguyên (phải qua float('12.5') trước) nên phát sinh ngay ngoại lệ ValueError. Nhánh except ValueError khớp đầu tiên sẽ bắt lỗi và in ra 'Lỗi ép kiểu'.",
    slideRef: "Chương 1 - Slide Bắt nhiều loại ngoại lệ"
  },
  {
    id: "q09",
    chapterId: "ch1-branching",
    difficulty: "Vận dụng",
    question: "Nhờ cơ chế đánh giá ngắn mạch (short-circuit evaluation), đoạn mã dưới đây in ra kết quả gì?",
    code: String.raw`x = 0
if x != 0 and (10 / x) > 1:
    print("Hợp lệ")
else:
    print("An toàn")`,
    options: [
      "Phát sinh lỗi ZeroDivisionError do thực hiện 10 / 0",
      "Hợp lệ",
      "An toàn",
      "Phát sinh lỗi SyntaxError"
    ],
    correctIndex: 2,
    explanation: "Toán tử and đánh giá từ trái sang phải theo cơ chế ngắn mạch: vì vế trái (x != 0) đã là False khi x = 0, Python biết chắc kết quả cả biểu thức and là False nên KHÔNG tính vế phải (10 / x). Nhờ đó không xảy ra lỗi chia cho 0 và chương trình in ra 'An toàn'.",
    slideRef: "Chương 1 - Slide Toán tử logic & Ngắn mạch"
  },
  {
    id: "q10",
    chapterId: "ch1-branching",
    difficulty: "Cơ bản",
    question: "Biểu thức so sánh chuỗi liên tiếp nào sau đây là cú pháp hợp lệ và tự nhiên nhất trong Python để kiểm tra biến diem nằm trong đoạn [5.0, 8.0)?",
    code: null,
    options: [
      "5.0 <= diem < 8.0",
      "5.0 <= diem && diem < 8.0",
      "diem >= 5.0 & diem < 8.0",
      "between(diem, 5.0, 8.0)"
    ],
    correctIndex: 0,
    explanation: "Python hỗ trợ viết chuỗi toán tử so sánh liên tiếp giống toán học: 5.0 <= diem < 8.0 (tương đương 5.0 <= diem and diem < 8.0 nhưng diem chỉ được định giá trị 1 lần). Python không có toán tử &&, còn & là toán tử bit.",
    slideRef: "Chương 1 - Slide Biểu thức điều kiện"
  },

  // =========================================================================
  // CHƯƠNG 2: LIST & LIST ĐA CHIỀU (11 CÂU)
  // =========================================================================
  {
    id: "q11",
    chapterId: "ch2-list",
    difficulty: "Bẫy đề thi",
    question: "Sau khi chạy đoạn chương trình sau, giá trị in ra màn hình là gì?",
    code: String.raw`a = [10, 20, 30, 40]
b = a
b[2] = 35
c = a.copy()
c[0] = 99
print(a[0], a[2])`,
    options: [
      "10 30",
      "10 35",
      "99 35",
      "99 30"
    ],
    correctIndex: 1,
    explanation: "Phép gán b = a không tạo danh sách mới mà chỉ sao chép tham chiếu (b và a cùng trỏ tới một vùng nhớ List), nên sửa b[2] = 35 làm a[2] cũng thành 35. Ngược lại, c = a.copy() tạo một bản sao nông độc lập ở vùng nhớ mới, nên c[0] = 99 không ảnh hưởng tới a[0] (vẫn là 10).",
    slideRef: "Chương 2 - Slide Tham chiếu List & copy() (# ... ?)"
  },
  {
    id: "q12",
    chapterId: "ch2-list",
    difficulty: "Vận dụng",
    question: "Kết quả của danh sách lst sau phép gán qua cắt lát (slice assignment) dưới đây là gì?",
    code: String.raw`lst = [1, 2, 3, 4]
lst[1:2] = [6, 8]
print(lst)`,
    options: [
      "[1, [6, 8], 3, 4]",
      "[1, 6, 8, 4]",
      "[1, 6, 8, 3, 4]",
      "Phát sinh lỗi ValueError vì kích thước vế phải khác lát cắt"
    ],
    correctIndex: 2,
    explanation: "Lát cắt lst[1:2] chỉ gồm 1 phần tử tại chỉ số 1 là [2] (chỉ số kết thúc 2 không được lấy). Khi gán một iterable [6, 8] vào lát cắt chuẩn (step=1), Python thay thế đoạn bị cắt bằng toàn bộ các phần tử mới và tự động co giãn độ dài list -> [1, 6, 8, 3, 4].",
    slideRef: "Chương 2 - Slide Slicing & Gán lát cắt (# ... ?)"
  },
  {
    id: "q13",
    chapterId: "ch2-list",
    difficulty: "Bẫy đề thi",
    question: "Điều gì xảy ra khi thực hiện lệnh lst.insert(10, 5) trên một danh sách chỉ có 3 phần tử?",
    code: String.raw`lst = [1, 2, 3]
lst.insert(10, 5)
print(lst)`,
    options: [
      "Phát sinh lỗi IndexError: list assignment index out of range",
      "Tự động điền thêm các giá trị None ở giữa rồi đặt 5 ở chỉ số 10",
      "Chèn phần tử 5 vào cuối danh sách mà không báo lỗi: [1, 2, 3, 5]",
      "Bỏ qua câu lệnh và giữ nguyên [1, 2, 3]"
    ],
    correctIndex: 2,
    explanation: "Phương thức list.insert(index, value) rất an toàn với biên chỉ số: nếu index lớn hơn hoặc bằng len(lst), Python không ném lỗi IndexError mà tự động chèn phần tử vào ngay cuối danh sách (giống append). Tương tự, nếu index âm vượt quá -len(lst), phần tử được chèn vào đầu danh sách.",
    slideRef: "Chương 2 - Slide Phương thức insert() (# ... ?)"
  },
  {
    id: "q14",
    chapterId: "ch2-list",
    difficulty: "Cơ bản",
    question: "Sự khác biệt giữa hai phương thức lst1.append(lst2) và lst1.extend(lst2) là gì?",
    code: String.raw`a = [1, 2]
a.append([3, 4])
b = [1, 2]
b.extend([3, 4])`,
    options: [
      "a là [1, 2, 3, 4], còn b là [1, 2, [3, 4]]",
      "a là [1, 2, [3, 4]] (độ dài 3), còn b là [1, 2, 3, 4] (độ dài 4)",
      "Cả a và b đều bằng [1, 2, 3, 4]",
      "extend() trả về một list mới, còn append() sửa trực tiếp trên list gốc"
    ],
    correctIndex: 1,
    explanation: "append(x) luôn coi x là MỘT phần tử duy nhất để thêm vào cuối list (nên [3, 4] trở thành list con lồng bên trong a, len(a) = 3). Trong khi đó extend(iterable) duyệt qua từng phần tử của iterable và nối lần lượt vào cuối list (len(b) = 4). Cả hai đều sửa trực tiếp tại chỗ (in-place) và trả về None.",
    slideRef: "Chương 2 - Slide append() vs extend()"
  },
  {
    id: "q15",
    chapterId: "ch2-list",
    difficulty: "Bẫy đề thi",
    question: "Cho đoạn mã dưới đây, nhận xét nào là CHÍNH XÁC về hành vi của phương thức remove()?",
    code: String.raw`lst = [1, 3, 2, 3, 4]
lst.remove(3)
lst.remove(6)`,
    options: [
      "Dòng lst.remove(3) xóa tất cả các số 3; dòng lst.remove(6) không làm gì cả",
      "Dòng lst.remove(3) chỉ xóa số 3 đầu tiên (còn [1, 2, 3, 4]); dòng lst.remove(6) phát sinh lỗi ValueError",
      "Dòng lst.remove(3) xóa phần tử ở chỉ số 3 (là số 3 thứ hai); dòng lst.remove(6) phát sinh lỗi IndexError",
      "Cả hai dòng đều chạy thành công và kết quả là [1, 2, 4]"
    ],
    correctIndex: 1,
    explanation: "list.remove(x) tìm và xóa CHỈ lần xuất hiện ĐẦU TIÊN của giá trị x trong danh sách (lst thành [1, 2, 3, 4]). Nếu giá trị x không tồn tại trong danh sách (như số 6), Python lập tức ném ngoại lệ ValueError: list.remove(x): x not in list.",
    slideRef: "Chương 2 - Slide Phương thức remove() (# ... ?)"
  },
  {
    id: "q16",
    chapterId: "ch2-list",
    difficulty: "Vận dụng",
    question: "Phương thức pop() hoạt động như thế nào trong hai câu lệnh dưới đây?",
    code: String.raw`lst = [10, 20, 30, 40]
x = lst.pop()
y = lst.pop(-9)`,
    options: [
      "x = 10 và y = 20 (tự lấy phần tử đầu tiên khi chỉ số âm quá nhỏ)",
      "x = 40, sau đó lst.pop(-9) phát sinh lỗi IndexError: pop index out of range",
      "x = 40, sau đó lst.pop(-9) phát sinh lỗi ValueError",
      "x = None và y = None"
    ],
    correctIndex: 1,
    explanation: "Khi không truyền đối số, lst.pop() xóa và trả về phần tử cuối cùng (x = 40, lst còn 3 phần tử [10, 20, 30]). Khác với insert(), phương thức pop(i) kiểm tra nghiêm ngặt chỉ số hợp lệ [-len, len-1]; do -9 nằm ngoài [-3, 2] nên Python ném lỗi IndexError.",
    slideRef: "Chương 2 - Slide Phương thức pop() (# ... ?)"
  },
  {
    id: "q17",
    chapterId: "ch2-list",
    difficulty: "Vận dụng",
    question: "Sự khác nhau giữa câu lệnh del lst và phương thức lst.clear() là gì?",
    code: String.raw`lst1 = [1, 2, 3]
lst1.clear()

lst2 = [1, 2, 3]
del lst2`,
    options: [
      "Hoàn toàn giống nhau, cả lst1 và lst2 đều trở thành danh sách rỗng []",
      "lst1 trở thành danh sách rỗng [], còn biến lst2 bị xóa khỏi bộ nhớ (truy cập lại lst2 sẽ gặp lỗi NameError)",
      "lst1.clear() xóa biến khỏi bộ nhớ, còn del lst2 chỉ làm rỗng danh sách",
      "del lst2 chỉ xóa phần tử cuối cùng của lst2"
    ],
    correctIndex: 1,
    explanation: "lst1.clear() xóa toàn bộ phần tử bên trong nhưng vẫn giữ lại đối tượng danh sách rỗng [] gắn với tên biến lst1. Ngược lại, del lst2 xóa hẳn định danh biến lst2 khỏi không gian tên hiện tại; nếu gọi print(lst2) sau đó sẽ bị lỗi NameError: name 'lst2' is not defined.",
    slideRef: "Chương 2 - Slide Xóa phần tử & del lst (# ... ?)"
  },
  {
    id: "q18",
    chapterId: "ch2-list",
    difficulty: "Bẫy đề thi",
    question: "Kết quả của danh sách fruits sau khi gọi phương thức fruits.sort() mặc định là gì?",
    code: String.raw`fruits = ['banana', 'Orange', 'Kiwi', 'cherry']
fruits.sort()
print(fruits)`,
    options: [
      "['banana', 'cherry', 'Kiwi', 'Orange']",
      "['Kiwi', 'Orange', 'banana', 'cherry']",
      "['Orange', 'Kiwi', 'cherry', 'banana']",
      "Phát sinh lỗi vì chuỗi vừa có chữ hoa vừa có chữ thường"
    ],
    correctIndex: 1,
    explanation: "Mặc định list.sort() so sánh chuỗi theo bảng mã ASCII/Unicode, trong đó toàn bộ chữ cái IN HOA ('A'-'Z': 65-90) có mã nhỏ hơn chữ cái thường ('a'-'z': 97-122). Vì vậy 'Kiwi' và 'Orange' được xếp trước 'banana' và 'cherry'. Muốn sắp xếp không phân biệt hoa thường, phải dùng fruits.sort(key=str.lower).",
    slideRef: "Chương 2 - Slide Sắp xếp sort() & key=str.lower (# ... ?)"
  },
  {
    id: "q19",
    chapterId: "ch2-list",
    difficulty: "Bẫy đề thi",
    question: "Khi khởi tạo ma trận 2 chiều bằng toán tử nhân [[0] * 3] * 5 rồi gán matrix[0][1] = 9, kết quả của matrix[4][1] là bao nhiêu?",
    code: String.raw`matrix = [[0] * 3] * 5
matrix[0][1] = 9
print(matrix[4][1])`,
    options: [
      "0",
      "9",
      "3",
      "Phát sinh lỗi IndexError"
    ],
    correctIndex: 1,
    explanation: "Biểu thức [[0] * 3] * 5 không tạo ra 5 danh sách hàng độc lập mà tạo ra một list ngoài chứa 5 tham chiếu cùng trỏ tới DUY NHẤT một list con [0, 0, 0]. Do đó khi sửa matrix[0][1] = 9, cả 5 hàng đều hiển thị phần tử cột 1 bằng 9! Để tạo đúng 5 hàng độc lập, phải viết [[0] * 3 for _ in range(5)].",
    slideRef: "Chương 2 - Slide List đa chiều & Bẫy nhân tham chiếu (# ... ?)"
  },
  {
    id: "q20",
    chapterId: "ch2-list",
    difficulty: "Cơ bản",
    question: "Kết quả của phép cắt lát danh sách với bước nhảy âm dưới đây là gì?",
    code: String.raw`nums = [10, 20, 30, 40, 50]
print(nums[3:0:-1])`,
    options: [
      "[40, 30, 20, 10]",
      "[40, 30, 20]",
      "[50, 40, 30]",
      "[]"
    ],
    correctIndex: 1,
    explanation: "Với bước nhảy âm step = -1, Python duyệt ngược từ chỉ số bắt đầu start = 3 (giá trị 40) lùi về trước chỉ số kết thúc stop = 0 (không bao gồm chỉ số 0). Các chỉ số được lấy lần lượt là 3, 2, 1 tương ứng [40, 30, 20].",
    slideRef: "Chương 2 - Slide Cắt lát Slicing nâng cao"
  },
  {
    id: "q21",
    chapterId: "ch2-list",
    difficulty: "Cơ bản",
    question: "Biểu thức List Comprehension nào dưới đây tạo ra danh sách bình phương của các số lẻ từ 0 đến 6?",
    code: null,
    options: [
      "[x**2 for x in range(7) if x % 2 != 0]",
      "[x**2 if x % 2 != 0 for x in range(7)]",
      "[for x in range(7): x**2 if x % 2 == 1]",
      "(x**2 for x in range(7) if x % 2 != 0)"
    ],
    correctIndex: 0,
    explanation: "Khi dùng List Comprehension để lọc phần tử (không có nhánh else), mệnh đề if phải đặt ở CUỐI sau vòng for: [biểu_thức for biến in iterable if điều_kiện]. Kết quả với range(7) là [1, 9, 25]. Phương án dùng ngoặc tròn () tạo ra generator object chứ không phải list.",
    slideRef: "Chương 2 - Slide List Comprehension"
  },

  // =========================================================================
  // CHƯƠNG 3: TUPLE, SET & DICTIONARY (10 CÂU)
  // =========================================================================
  {
    id: "q22",
    chapterId: "ch3-tuple-set-dict",
    difficulty: "Bẫy đề thi",
    question: "Kiểu dữ liệu của hai biến t1 và t2 trong đoạn mã sau lần lượt là gì?",
    code: String.raw`t1 = (50)
t2 = (50,)
print(type(t1).__name__, type(t2).__name__)`,
    options: [
      "tuple tuple",
      "int tuple",
      "tuple list",
      "int int"
    ],
    correctIndex: 1,
    explanation: "Khi viết (50) không có dấu phẩy, Python hiểu cặp ngoặc tròn chỉ là ngoặc nhóm biểu thức toán học nên t1 có kiểu int. Để khai báo một Tuple chỉ có đúng 1 phần tử, BẮT BUỘC phải có dấu phẩy phía sau phần tử đó: (50,).",
    slideRef: "Chương 3 - Slide Khai báo Tuple 1 phần tử (# ... ?)"
  },
  {
    id: "q23",
    chapterId: "ch3-tuple-set-dict",
    difficulty: "Bẫy đề thi",
    question: "Khi thực hiện giải nén (unpacking) một Tuple với toán tử dấu sao (*), giá trị và kiểu dữ liệu của biến AnhEm là gì?",
    code: String.raw`(Ti, Teo, *AnhEm) = ('Tí', 'Tèo', 'Tũn', 'Tĩn')
print(AnhEm, type(AnhEm).__name__)`,
    options: [
      "('Tũn', 'Tĩn') tuple",
      "['Tũn', 'Tĩn'] list",
      "{'Tũn', 'Tĩn'} set",
      "Phát sinh lỗi ValueError: too many values to unpack"
    ],
    correctIndex: 1,
    explanation: "Trong Python, biến có dấu * khi unpacking (*AnhEm) sẽ gom tất cả các phần tử còn dư lại thành một đối tượng kiểu LIST (danh sách), ngay cả khi vế phải đang giải nén là một Tuple hay một chuỗi! Do đó AnhEm = ['Tũn', 'Tĩn'] và kiểu là list.",
    slideRef: "Chương 3 - Slide Unpacking Tuple với * (# ... ?)"
  },
  {
    id: "q24",
    chapterId: "ch3-tuple-set-dict",
    difficulty: "Cơ bản",
    question: "Điều gì xảy ra khi gọi phương thức tuple1.index(8) nếu giá trị 8 không tồn tại trong tuple1?",
    code: String.raw`tuple1 = (1, 3, 5, 7, 9)
pos = tuple1.index(8)`,
    options: [
      "Trả về -1 giống phương thức find() của chuỗi",
      "Trả về None",
      "Phát sinh ngoại lệ ValueError: tuple.index(x): x not in tuple",
      "Trả về độ dài của tuple là 5"
    ],
    correctIndex: 2,
    explanation: "Tuple chỉ hỗ trợ 2 phương thức là count() và index(). Khác với str.find() trả về -1, phương thức tuple.index(x) (cũng như list.index(x)) sẽ ném ngoại lệ ValueError nếu không tìm thấy giá trị x.",
    slideRef: "Chương 3 - Slide Các phương thức của Tuple (# ... ?)"
  },
  {
    id: "q25",
    chapterId: "ch3-tuple-set-dict",
    difficulty: "Bẫy đề thi",
    question: "Độ dài len(s) của tập hợp Set dưới đây bằng bao nhiêu?",
    code: String.raw`s = {1, True, 0, False, 2}
print(len(s), s)`,
    options: [
      "5",
      "4",
      "3",
      "2"
    ],
    correctIndex: 2,
    explanation: "Trong Python, kiểu bool là lớp con của int với True == 1 (và hash(True) == hash(1)), False == 0 (và hash(False) == hash(0)). Vì Set không chứa các phần tử trùng nhau về giá trị và mã băm, True bị coi là trùng với 1, False bị coi là trùng với 0 (giữ lại phần tử xuất hiện trước là 1 và 0). Tập hợp chỉ còn {0, 1, 2} có độ dài bằng 3.",
    slideRef: "Chương 3 - Slide Đặc điểm của Set (# ... ?)"
  },
  {
    id: "q26",
    chapterId: "ch3-tuple-set-dict",
    difficulty: "Vận dụng",
    question: "Phát biểu nào sau đây phân biệt ĐÚNG về khởi tạo Set rỗng và hai phương thức xóa phần tử remove() vs discard() của Set?",
    code: null,
    options: [
      "s = {} tạo Set rỗng; cả remove(x) và discard(x) đều báo lỗi KeyError nếu x không tồn tại",
      "s = set() tạo Set rỗng (vì {} tạo Dict rỗng); remove(x) ném lỗi KeyError khi thiếu x, còn discard(x) không báo lỗi",
      "s = set() tạo Set rỗng; discard(x) ném lỗi ValueError khi thiếu x, còn remove(x) không báo lỗi",
      "Set không thể thay đổi phần tử sau khi tạo nên không có remove() và discard()"
    ],
    correctIndex: 1,
    explanation: "Cặp ngoặc nhọn rỗng {} luôn được Python hiểu là một Dictionary rỗng, nên muốn tạo Set rỗng bắt buộc viết set(). Khi xóa phần tử không có trong Set: s.remove(x) phát sinh lỗi KeyError, trong khi s.discard(x) bỏ qua êm thấm và không báo lỗi.",
    slideRef: "Chương 3 - Slide Khởi tạo Set & remove() vs discard()"
  },
  {
    id: "q27",
    chapterId: "ch3-tuple-set-dict",
    difficulty: "Vận dụng",
    question: "Cho hai tập hợp A = {1, 2, 3, 4} và B = {3, 4, 5, 6}. Kết quả của phép hiệu đối xứng A ^ B (tương đương A.symmetric_difference(B)) là gì?",
    code: String.raw`A = {1, 2, 3, 4}
B = {3, 4, 5, 6}
print(A ^ B)`,
    options: [
      "{3, 4}",
      "{1, 2}",
      "{1, 2, 5, 6}",
      "{1, 2, 3, 4, 5, 6}"
    ],
    correctIndex: 2,
    explanation: "Các phép toán trên Set: Hợp A | B = {1,2,3,4,5,6}; Giao A & B = {3,4}; Hiệu A - B = {1,2}; Hiệu đối xứng A ^ B lấy các phần tử chỉ thuộc A hoặc chỉ thuộc B (không thuộc phần giao của cả hai) -> {1, 2, 5, 6}.",
    slideRef: "Chương 3 - Slide Các phép toán tập hợp Set"
  },
  {
    id: "q28",
    chapterId: "ch3-tuple-set-dict",
    difficulty: "Vận dụng",
    question: "Đối tượng nào sau đây KHÔNG THỂ dùng làm khóa (key) cho một Dictionary trong Python?",
    code: null,
    options: [
      "Chuỗi ký tự 'MSSV'",
      "Số nguyên 2025 hoặc số thực 3.14",
      "Tuple chỉ chứa các số nguyên (10, 20)",
      "Danh sách [10, 20] hoặc Tuple có chứa danh sách ([1, 2], 3)"
    ],
    correctIndex: 3,
    explanation: "Khóa (key) của Dictionary bắt buộc phải là đối tượng bất biến và băm được (hashable). List là kiểu khả biến (mutable - unhashable) nên dùng [10, 20] hay một Tuple bên trong có chứa List làm key sẽ gây lỗi TypeError: unhashable type: 'list'.",
    slideRef: "Chương 3 - Slide Quy tắc Khóa của Dictionary"
  },
  {
    id: "q29",
    chapterId: "ch3-tuple-set-dict",
    difficulty: "Cơ bản",
    question: "Khi truy xuất Dictionary bằng phương thức d.get('diem', 0) mà khóa 'diem' chưa tồn tại trong d, kết quả trả về là gì?",
    code: String.raw`sv = {"ten": "An", "lop": "23110"}
kq1 = sv.get("diem")
kq2 = sv.get("diem", 0)
print(kq1, kq2)`,
    options: [
      "Phát sinh lỗi KeyError ngay ở dòng kq1",
      "None 0",
      "0 0",
      "False 0"
    ],
    correctIndex: 1,
    explanation: "Khác với truy xuất trực tiếp sv['diem'] gây lỗi KeyError khi không thấy khóa, phương thức dict.get(key, default=None) trả về giá trị mặc định: nếu không truyền đối số thứ hai thì trả về None (kq1 = None); nếu truyền 0 thì trả về 0 (kq2 = 0).",
    slideRef: "Chương 3 - Slide Truy xuất Dictionary với get()"
  },
  {
    id: "q30",
    chapterId: "ch3-tuple-set-dict",
    difficulty: "Cơ bản",
    question: "Các phương thức d.keys(), d.values(), d.items() và d.update() trong Dictionary hoạt động như thế nào?",
    code: String.raw`d = {"a": 1, "b": 2}
d.update({"b": 20, "c": 30})
print(list(d.items()))`,
    options: [
      "[('a', 1), ('b', 2), ('b', 20), ('c', 30)]",
      "[('a', 1), ('b', 20), ('c', 30)]",
      "['a', 'b', 'c']",
      "[1, 20, 30]"
    ],
    correctIndex: 1,
    explanation: "d.update() cập nhật giá trị mới cho khóa đã tồn tại ('b' đổi từ 2 thành 20) và thêm mới các khóa chưa có ('c': 30). d.items() trả về view gồm các cặp tuple (key, value), nên list(d.items()) cho kết quả [('a', 1), ('b', 20), ('c', 30)].",
    slideRef: "Chương 3 - Slide keys(), values(), items() & update()"
  },
  {
    id: "q31",
    chapterId: "ch3-tuple-set-dict",
    difficulty: "Bẫy đề thi",
    question: "Từ phiên bản Python 3.7 trở đi, thứ tự phần tử trong Dictionary và hành vi của phương thức d.popitem() có đặc điểm gì?",
    code: String.raw`d = {"x": 10, "y": 20}
d["z"] = 30
item = d.popitem()
print(item)`,
    options: [
      "Dictionary không có thứ tự; popitem() luôn xóa một phần tử ngẫu nhiên",
      "Dictionary bảo toàn thứ tự chèn (insertion order); popitem() xóa và trả về cặp (key, value) được thêm vào CUỐI CÙNG ('z', 30) theo nguyên tắc LIFO",
      "Dictionary tự động sắp xếp khóa theo thứ tự bảng chữ cái; popitem() xóa phần tử đầu tiên ('x', 10)",
      "popitem() chỉ trả về giá trị 30 chứ không trả về khóa 'z'"
    ],
    correctIndex: 1,
    explanation: "Trước Python 3.7, Dictionary không đảm bảo thứ tự và popitem() lấy ra một cặp bất kỳ. Từ Python 3.7+, chuẩn ngôn ngữ đảm bảo Dictionary giữ nguyên thứ tự chèn phần tử, và d.popitem() luôn xóa & trả về tuple (key, value) cuối cùng vừa thêm vào theo cơ chế LIFO -> ('z', 30).",
    slideRef: "Chương 3 - Slide Thứ tự Dictionary Python 3.7+ & popitem() (# ... ?)"
  },

  // =========================================================================
  // CHƯƠNG 4: XỬ LÝ CHUỖI, ĐỊNH DẠNG %, ESCAPE SEQUENCE & UNICODE (10 CÂU)
  // =========================================================================
  {
    id: "q32",
    chapterId: "ch4-string",
    difficulty: "Cơ bản",
    question: "Đặc điểm nào sau đây là ĐÚNG về chuỗi ký tự (str) và chuỗi nhiều dòng '''...''' trong Python?",
    code: String.raw`s = '''Dòng 1
Dòng 2'''`,
    options: [
      "Chuỗi trong Python có thể thay đổi trực tiếp từng ký tự như s[0] = 'd'",
      "Chuỗi là kiểu bất biến (immutable); cặp 3 dấu nháy '''...''' hoặc \"\"\"...\"\"\" cho phép viết chuỗi trải trên nhiều dòng và giữ nguyên ký tự xuống dòng \\n",
      "Chuỗi '''...''' tự động xóa mọi dấu xuống dòng và nối thành một dòng duy nhất",
      "Python có kiểu dữ liệu char riêng cho 1 ký tự và str cho nhiều ký tự"
    ],
    correctIndex: 1,
    explanation: "Trong Python không có kiểu char riêng (1 ký tự vẫn là str độ dài 1) và str là kiểu bất biến (gán s[0] = 'd' sẽ gây lỗi TypeError). Cặp ba dấu nháy đơn '''...''' hoặc kép \"\"\"...\"\"\" dùng để biểu diễn chuỗi nhiều dòng (multiline string) hoặc viết docstring.",
    slideRef: "Chương 4 - Slide Khai báo chuỗi & Chuỗi nhiều dòng"
  },
  {
    id: "q33",
    chapterId: "ch4-string",
    difficulty: "Cơ bản",
    question: "Kết quả in ra màn hình sau khi áp dụng liên tiếp strip() và capitalize() là gì?",
    code: String.raw`s = "   lẬP TRÌNH python   "
print(s.strip().capitalize())`,
    options: [
      "LẬP TRÌNH PYTHON",
      "Lập trình python",
      "Lập Trình Python",
      "   Lập trình python   "
    ],
    correctIndex: 1,
    explanation: "s.strip() loại bỏ toàn bộ khoảng trắng dư thừa ở hai đầu trái và phải của chuỗi. Tiếp theo, capitalize() viết HOA duy nhất ký tự đầu tiên của chuỗi và chuyển tất cả các ký tự còn lại về chữ thường -> 'Lập trình python' (khác với title() viết hoa chữ cái đầu mỗi từ).",
    slideRef: "Chương 4 - Slide Các phương thức strip() & capitalize()"
  },
  {
    id: "q34",
    chapterId: "ch4-string",
    difficulty: "Cơ bản",
    question: "Đoạn mã kết hợp split(',') và join() dưới đây in ra kết quả gì?",
    code: String.raw`data = "Python,NumPy,Matplotlib"
parts = data.split(",")
print(" -> ".join(parts))`,
    options: [
      "['Python', 'NumPy', 'Matplotlib']",
      "Python -> NumPy -> Matplotlib",
      "Python, -> ,NumPy, -> ,Matplotlib",
      "Phát sinh lỗi vì join() phải gọi từ đối tượng list: parts.join(' -> ')"
    ],
    correctIndex: 1,
    explanation: "data.split(',') tách chuỗi theo dấu phẩy thành danh sách ['Python', 'NumPy', 'Matplotlib']. Sau đó phương thức ' -> '.join(parts) được gọi từ chuỗi phân cách để nối các chuỗi trong danh sách lại với nhau -> 'Python -> NumPy -> Matplotlib'.",
    slideRef: "Chương 4 - Slide Tách & nối chuỗi split() / join()"
  },
  {
    id: "q35",
    chapterId: "ch4-string",
    difficulty: "Vận dụng",
    question: "Kết quả in ra của các phương thức tìm kiếm find(), rfind() và kiểm tra startswith() dưới đây là gì?",
    code: String.raw`s = "banana"
print(s.find("na"), s.rfind("na"), s.find("xyz"), s.startswith("ba"))`,
    options: [
      "2 4 -1 True",
      "2 2 -1 True",
      "2 4 None True",
      "Phát sinh lỗi ValueError khi tìm 'xyz'"
    ],
    correctIndex: 0,
    explanation: "s.find('na') tìm từ trái sang phải, gặp 'na' đầu tiên ở chỉ số 2. s.rfind('na') tìm từ phải sang trái, gặp 'na' cuối cùng ở chỉ số 4. Khi không tìm thấy ('xyz'), find() và rfind() trả về -1 (không ném lỗi ValueError như index()). startswith('ba') trả về True.",
    slideRef: "Chương 4 - Slide find(), rfind(), startswith(), endswith() (# ... ?)"
  },
  {
    id: "q36",
    chapterId: "ch4-string",
    difficulty: "Bẫy đề thi",
    question: "Biểu thức 'FIT-UTE'.isalnum() trả về kết quả nào và vì sao?",
    code: String.raw`print('FIT-UTE'.isalnum())`,
    options: [
      "True, vì chuỗi chứa các chữ cái tiếng Anh hợp lệ",
      "False, vì ký tự dấu gạch ngang '-' không phải là chữ cái (alpha) cũng không phải chữ số (numeric)",
      "False, vì chuỗi có chứa chữ in hoa",
      "True, vì isalnum() cho phép dấu gạch ngang và gạch dưới"
    ],
    correctIndex: 1,
    explanation: "Phương thức str.isalnum() chỉ trả về True khi chuỗi khác rỗng và MỌI ký tự trong chuỗi đều là chữ cái hoặc chữ số. Ký tự '-' (cũng như khoảng trắng ' ' hay '_') là ký tự đặc biệt nên 'FIT-UTE'.isalnum() trả về False.",
    slideRef: "Chương 4 - Slide Nhóm hàm kiểm tra chuỗi isalnum() (# ... ?)"
  },
  {
    id: "q37",
    chapterId: "ch4-string",
    difficulty: "Cơ bản",
    question: "Kết quả của lệnh căn giữa chuỗi 'UTE'.center(9, '*') là gì?",
    code: String.raw`print('UTE'.center(9, '*'))`,
    options: [
      "******UTE",
      "UTE******",
      "***UTE***",
      "*********UTE*********"
    ],
    correctIndex: 2,
    explanation: "Phương thức center(width, fillchar) căn chuỗi vào chính giữa một khung có tổng độ dài bằng width (9 ký tự). Vì 'UTE' đã dài 3 ký tự, còn thiếu 9 - 3 = 6 ký tự '*' được chia đều sang hai bên (mỗi bên 3 dấu '*'): '***UTE***'. Tương tự ljust() căn trái và rjust() căn phải.",
    slideRef: "Chương 4 - Slide Căn lề chuỗi center(), ljust(), rjust()"
  },
  {
    id: "q38",
    chapterId: "ch4-string",
    difficulty: "Vận dụng",
    question: "Kết quả của phép định dạng chuỗi với các mã chuyển đổi hệ cơ số %d, %o, %x, %X cho số nguyên 255 là gì?",
    code: String.raw`n = 255
print("%d | %o | %x | %X" % (n, n, n, n))`,
    options: [
      "255 | 377 | ff | FF",
      "255 | 11111111 | ff | FF",
      "255 | 377 | 0xff | 0XFF",
      "255.0 | 377 | FF | ff"
    ],
    correctIndex: 0,
    explanation: "Trong toán tử định dạng % của chuỗi: %d in số nguyên hệ thập phân (255); %o in hệ bát phân octal (255 = 3*64 + 7*8 + 7 = 377); %x in hệ thập lục phân hexa chữ thường (ff); %X in hệ thập lục phân hexa chữ HOA (FF).",
    slideRef: "Chương 4 - Slide Định dạng chuỗi với toán tử %"
  },
  {
    id: "q39",
    chapterId: "ch4-string",
    difficulty: "Vận dụng",
    question: "Sự khác nhau giữa các mã định dạng số thực %.2f, %.2e và %g trong toán tử % là gì?",
    code: String.raw`val = 12345.6
print("%.2f | %.2e | %g" % (val, val, 12.5000))`,
    options: [
      "12345.60 | 1.23e+04 | 12.5",
      "12345.6 | 123.45e+02 | 12.5000",
      "12345.60 | 1.23E4 | 12",
      "12300 | 1.23e+04 | 12.50"
    ],
    correctIndex: 0,
    explanation: "%.2f định dạng số dấu phẩy tĩnh với đúng 2 chữ số sau dấu chấm (12345.60); %.2e định dạng theo ký hiệu khoa học mũ cơ số 10 chữ thường (1.23e+04); %g tự động chọn dạng ngắn gọn hơn giữa %f và %e đồng thời lược bỏ các chữ số 0 vô nghĩa ở đuôi thập phân (12.5000 -> 12.5).",
    slideRef: "Chương 4 - Slide Định dạng số thực %f, %e, %g"
  },
  {
    id: "q40",
    chapterId: "ch4-string",
    difficulty: "Bẫy đề thi",
    question: "Trong bảng ký tự thoát (Escape Sequences) của Python, ký tự '\\a' (mã ASCII 0x07) và '\\r' lần lượt có ý nghĩa gì?",
    code: String.raw`print("Hello\rWorld\a")`,
    options: [
      "\\a là căn lề tự động (align); \\r là đọc chuỗi thô (raw)",
      "\\a là phát tiếng chuông cảnh báo (ASCII Bell - 0x07); \\r là đưa con trỏ về đầu dòng hiện tại (Carriage Return)",
      "\\a là xóa 1 ký tự lùi (Backspace); \\r là xuống dòng mới (Newline)",
      "\\a là tab dọc (Vertical Tab); \\r là tab ngang (Horizontal Tab)"
    ],
    correctIndex: 1,
    explanation: "Bảng Escape Sequence chuẩn trong giáo trình: \\a là ASCII Bell/Alert (0x07 - phát âm báo); \\b là Backspace (xóa lùi); \\n là Newline (xuống dòng); \\r là Carriage Return (đưa con trỏ về đầu dòng hiện tại để ghi đè); \\t là Horizontal Tab; \\v là Vertical Tab.",
    slideRef: "Chương 4 - Slide Ký tự thoát Escape Sequences"
  },
  {
    id: "q41",
    chapterId: "ch4-string",
    difficulty: "Vận dụng",
    question: "Khi in hai chuỗi Unicode và Raw String dưới đây, kết quả thu được lần lượt là gì?",
    code: String.raw`s1 = u'\u265E'
s2 = r'C:\new\test'
print(len(s1), len(r'\n'))`,
    options: [
      "1 và 1",
      "6 và 2",
      "1 và 2",
      "6 và 1"
    ],
    correctIndex: 2,
    explanation: "Chuỗi u'\\u265E' biểu diễn đúng 1 ký tự Unicode có mã hex 265E (quân Mã cờ vua '♞') nên len(s1) = 1. Ngược lại, tiền tố r'...' (Raw string) giữ nguyên dấu gạch chéo ngược '\\' như ký tự thường mà không biến thành ký tự thoát, nên r'\\n' gồm 2 ký tự riêng biệt ('\\' và 'n'), có độ dài bằng 2.",
    slideRef: "Chương 4 - Slide Chuỗi Unicode & Raw String"
  },

  // =========================================================================
  // CHƯƠNG 5: HÀM, SCOPE, LAMBDA, ĐỆ QUY & MODULE CHUẨN (13 CÂU)
  // (Bao gồm trọn bộ 7 câu trắc nghiệm gốc ở Slide 36 chương Hàm)
  // =========================================================================
  {
    id: "q42",
    chapterId: "ch5-function",
    difficulty: "Cơ bản",
    question: "[Slide 36 - Câu 1] Từ khóa nào được sử dụng để kết thúc hàm và trả về giá trị cho nơi gọi hàm trong Python?",
    code: null,
    options: [
      "break",
      "yield_back",
      "return",
      "exit"
    ],
    correctIndex: 2,
    explanation: "Từ khóa return dùng để thoát khỏi hàm và trả kết quả về cho lời gọi hàm. Lưu ý: nếu hàm không có câu lệnh return hoặc chỉ viết return trống, Python mặc định trả về giá trị đặc biệt None.",
    slideRef: "Chương 5 - Slide 36 (Câu hỏi trắc nghiệm 1)"
  },
  {
    id: "q43",
    chapterId: "ch5-function",
    difficulty: "Cơ bản",
    question: "[Slide 36 - Câu 2] Chuỗi văn bản đặt ngay dòng đầu tiên bên trong thân hàm dùng để mô tả chức năng và tham số của hàm được gọi là gì?",
    code: String.raw`def tinh_tong(a, b):
    """Hàm trả về tổng của hai số a và b."""
    return a + b`,
    options: [
      "Comment एक dòng (#)",
      "Docstring (Documentation string - truy cập qua thuộc tính __doc__)",
      "Annotation",
      "Header string"
    ],
    correctIndex: 1,
    explanation: "Docstring (Documentation string) là chuỗi đặt trong cặp '''...''' hoặc \"\"\"...\"\"\" ngay dòng đầu tiên của hàm, module hoặc class. Khác với chú thích # bị trình thông dịch bỏ qua, docstring được lưu lại ở thời điểm chạy trong thuộc tính ten_ham.__doc__ và hiển thị khi gọi help(ten_ham).",
    slideRef: "Chương 5 - Slide 36 (Câu hỏi trắc nghiệm 2)"
  },
  {
    id: "q44",
    chapterId: "ch5-function",
    difficulty: "Cơ bản",
    question: "[Slide 36 - Câu 3] Hai loại hàm cơ bản được phân nhóm trong ngôn ngữ lập trình Python là gì?",
    code: null,
    options: [
      "Built-in function (hàm tích hợp sẵn) và User-defined function (hàm do người dùng tự định nghĩa)",
      "Static function và Dynamic function",
      "System function và Private function",
      "Public function và Protected function"
    ],
    correctIndex: 0,
    explanation: "Theo giáo trình Python, hàm được chia thành 2 nhóm chính: Built-in functions (các hàm dựng sẵn của Python như print(), len(), range(), round(), eval()...) và User-defined functions (các hàm do lập trình viên tự định nghĩa bằng từ khóa def hoặc lambda).",
    slideRef: "Chương 5 - Slide 36 (Câu hỏi trắc nghiệm 3)"
  },
  {
    id: "q45",
    chapterId: "ch5-function",
    difficulty: "Vận dụng",
    question: "[Slide 36 - Câu 4] Trong Python, một hàm (def) có thể được khai báo ở vị trí nào?",
    code: null,
    options: [
      "Bên trong một Module",
      "Bên trong một Class (trở thành phương thức)",
      "Bên trong một hàm khác (hàm lồng nhau - nested function)",
      "Tất cả đều đúng"
    ],
    correctIndex: 3,
    explanation: "Trong Python, hàm là đối tượng hạng nhất (first-class object) nên rất linh hoạt: có thể khai báo ở cấp độ Module, bên trong một Class, hoặc khai báo lồng ngay bên trong một hàm khác (nested/inner function). Do đó đáp án đúng là Tất cả đều đúng.",
    slideRef: "Chương 5 - Slide 36 (Câu hỏi trắc nghiệm 4)"
  },
  {
    id: "q46",
    chapterId: "ch5-function",
    difficulty: "Cơ bản",
    question: "[Slide 36 - Câu 5] Để sử dụng hàm sqrt(x) tính căn bậc hai của một số thực không âm trong Python chuẩn, ta cần nạp thư viện nào?",
    code: String.raw`import ______
print(______.sqrt(25))`,
    options: [
      "stdlib",
      "math",
      "calc",
      "random"
    ],
    correctIndex: 1,
    explanation: "Hàm sqrt() không phải là built-in function trực tiếp mà nằm trong module toán học chuẩn math. Ta cần khai báo import math (gọi math.sqrt(25)) hoặc from math import sqrt.",
    slideRef: "Chương 5 - Slide 36 (Câu hỏi trắc nghiệm 5)"
  },
  {
    id: "q47",
    chapterId: "ch5-function",
    difficulty: "Cơ bản",
    question: "[Slide 36 - Câu 6] Các giá trị thực tế (đối số - arguments) được truyền vào cho các tham số hình thức của hàm thông qua đâu?",
    code: null,
    options: [
      "Từ khóa import",
      "Lời gọi hàm (Function call)",
      "Chuỗi Docstring của hàm",
      "Câu lệnh return"
    ],
    correctIndex: 1,
    explanation: "Khi định nghĩa hàm ta khai báo các tham số (parameters); còn khi thực thi, các giá trị thực tế (arguments) được truyền vào hàm thông qua Lời gọi hàm (Function call), ví dụ: tinh_tong(5, 10).",
    slideRef: "Chương 5 - Slide 36 (Câu hỏi trắc nghiệm 6)"
  },
  {
    id: "q48",
    chapterId: "ch5-function",
    difficulty: "Cơ bản",
    question: "[Slide 36 - Câu 7] Đâu là lợi ích chính của việc phân rã chương trình thành các hàm trong Python?",
    code: null,
    options: [
      "Chia nhỏ bài toán phức tạp thành các phần nhỏ dễ quản lý và dễ đọc",
      "Tái sử dụng mã nguồn nhiều lần, tránh lặp lại code (DRY)",
      "Thuận tiện cho việc kiểm thử, gỡ lỗi và bảo trì chương trình",
      "Tất cả các lợi ích trên đều đúng"
    ],
    correctIndex: 3,
    explanation: "Sử dụng hàm mang lại cả 3 lợi ích cốt lõi của lập trình cấu trúc/module hóa: chia để trị bài toán lớn, tái sử dụng mã nguồn không cần viết lại, và cô lập phạm vi giúp kiểm thử/bảo trì dễ dàng.",
    slideRef: "Chương 5 - Slide 36 (Câu hỏi trắc nghiệm 7)"
  },
  {
    id: "q49",
    chapterId: "ch5-function",
    difficulty: "Bẫy đề thi",
    question: "Ngăn xếp lời gọi hàm (Call Stack) hoạt động theo nguyên tắc nào và đoạn mã dưới đây in ra giá trị bao nhiêu?",
    code: String.raw`n = 3
def increase():
    n = 2
    n = n + 1

increase()
print(n)`,
    options: [
      "Nguyên tắc FIFO (Vào trước ra trước); in ra 4",
      "Nguyên tắc LIFO (Vào sau ra trước); in ra 3",
      "Nguyên tắc LIFO (Vào sau ra trước); in ra 4",
      "Nguyên tắc FIFO (Vào trước ra trước); in ra 3"
    ],
    correctIndex: 1,
    explanation: "Các lời gọi hàm được quản lý trên Call Stack theo nguyên tắc LIFO (Last In, First Out - hàm được gọi sau cùng sẽ kết thúc trước). Bên trong increase(), phép gán n = 2 tạo ra một biến CỤC BỘ n mới chỉ sống trong stack frame của hàm đó và biến mất khi hàm kết thúc; biến toàn cục n = 3 bên ngoài hoàn toàn không bị thay đổi nên print(n) in ra 3.",
    slideRef: "Chương 5 - Slide Cơ chế LIFO & Phạm vi biến cục bộ (# ... ?)"
  },
  {
    id: "q50",
    chapterId: "ch5-function",
    difficulty: "Bẫy đề thi",
    question: "Tại sao đoạn mã dưới đây phát sinh lỗi khi chạy và đó là lỗi gì?",
    code: String.raw`s = "Python"
def change():
    s = s + " is great!"
    print(s)

change()`,
    options: [
      "In ra 'Python is great!' bình thường, không có lỗi",
      "Lỗi UnboundLocalError: do có phép gán s = ... trong hàm nên Python coi s là biến cục bộ chưa được khởi tạo giá trị trước khi đọc ở vế phải (cần thêm global s)",
      "Lỗi SyntaxError vì không được cộng chuỗi trong hàm",
      "Lỗi TypeError vì chuỗi s là bất biến"
    ],
    correctIndex: 1,
    explanation: "Khi trình biên dịch Python thấy phép gán `s = ...` trong thân hàm `change()` mà không có khai báo `global s` (hoặc `nonlocal` với hàm lồng nhau), Python đánh dấu `s` là biến cục bộ của hàm. Khi thực thi vế phải `s + ' is great!'`, biến cục bộ `s` chưa được gán giá trị nên ném lỗi `UnboundLocalError`. Khắc phục: thêm dòng `global s` ở đầu hàm `change()`.",
    slideRef: "Chương 5 - Slide Từ khóa global & nonlocal (# ... ?)"
  },
  {
    id: "q51",
    chapterId: "ch5-function",
    difficulty: "Vận dụng",
    question: "Trong định nghĩa hàm có sử dụng dấu `/`, dấu `*`, `*args` và `**kwargs`, phát biểu nào sau đây là CHÍNH XÁC?",
    code: String.raw`def demo(a, /, b, *, c):
    return a + b + c

def gom(*args, **kwargs):
    print(type(args).__name__, type(kwargs).__name__)`,
    options: [
      "Tham số trước dấu `/` chỉ được truyền theo vị trí (positional-only); sau dấu `*` chỉ được truyền theo tên (keyword-only); `args` là tuple và `kwargs` là dict",
      "Tham số trước dấu `/` là keyword-only; sau dấu `*` là positional-only; `args` là list và `kwargs` là dict",
      "`args` có kiểu list và `kwargs` có kiểu tuple",
      "Lời gọi demo(a=1, b=2, c=3) hoàn toàn hợp lệ"
    ],
    correctIndex: 0,
    explanation: "Quy tắc tham số Python 3.8+: Các tham số đứng TRƯỚC `/` bắt buộc truyền theo vị trí (gọi demo(a=1, ...) sẽ lỗi TypeError). Các tham số đứng SAU `*` bắt buộc truyền theo tên từ khóa (ví dụ c=3). Tham số `*args` gom các đối số vị trí dư thành một `tuple`, còn `**kwargs` gom các đối số từ khóa dư thành một `dict`.",
    slideRef: "Chương 5 - Slide Tham số /, *, *args và **kwargs"
  },
  {
    id: "q52",
    chapterId: "ch5-function",
    difficulty: "Vận dụng",
    question: "Kết quả của đoạn mã truyền hàm ẩn danh lambda vào hàm bậc cao handle dưới đây là gì, và giới hạn độ sâu đệ quy mặc định của Python là bao nhiêu?",
    code: String.raw`def handle(f, x, y):
    return f(x, y)

kq = handle(lambda x, y: x + y, 7, 9)
print(kq)`,
    options: [
      "kq = 16; giới hạn đệ quy mặc định là khoảng 1000 lần gọi (vượt quá gây lỗi RecursionError)",
      "kq = 63; giới hạn đệ quy mặc định là không giới hạn",
      "kq = (7, 9); giới hạn đệ quy mặc định là 256 lần gọi (vượt quá gây lỗi MemoryError)",
      "Phát sinh lỗi SyntaxError vì lambda không được nhận 2 tham số"
    ],
    correctIndex: 0,
    explanation: "Biểu thức `lambda x, y: x + y` tạo một hàm ẩn danh nhận 2 tham số và trả về tổng của chúng; `handle(..., 7, 9)` gọi `f(7, 9)` trả về `16`. Với hàm đệ quy, Python đặt giới hạn ngăn xếp mặc định là `1000` khung gọi hàm (kiểm tra bằng `sys.getrecursionlimit()`) để chống tràn bộ nhớ; nếu đệ quy vô hạn sẽ dừng với lỗi `RecursionError`.",
    slideRef: "Chương 5 - Slide Hàm Lambda & Đệ quy (# ... ?)"
  },
  {
    id: "q53",
    chapterId: "ch5-function",
    difficulty: "Bẫy đề thi",
    question: "Kết quả in ra của hai hàm tích hợp round() với đối số âm và eval() dưới đây là gì?",
    code: String.raw`x = round(3666.67, -2)
y = eval("2 ** 3 + 4")
print(x, y)`,
    options: [
      "3666.0 12",
      "3700.0 12",
      "3600.0 2 ** 3 + 4",
      "Phát sinh lỗi ValueError vì ndigits trong round() không được âm"
    ],
    correctIndex: 1,
    explanation: "Trong `round(number, ndigits)`, khi `ndigits` là số âm (`-2`), Python làm tròn sang phần nguyên đến hàng trăm (`10^2`): `3666.67` gần `3700` hơn `3600`, và giữ nguyên kiểu float nên trả về `3700.0`. Hàm `eval()` phân tích và tính giá trị biểu thức Python hợp lệ nằm trong chuỗi: `2 ** 3 + 4 = 8 + 4 = 12`.",
    slideRef: "Chương 5 - Slide Hàm round() với ndigits âm & eval() (# ... ?)"
  },
  {
    id: "q54",
    chapterId: "ch5-function",
    difficulty: "Vận dụng",
    question: "Trong các thư viện chuẩn datetime và random, phát biểu nào sau đây là ĐÚNG?",
    code: String.raw`import datetime, random
# d.strftime("%B") và d.strftime("%w")
# random.randrange(0, 10, 2)`,
    options: [
      "%B trả về số thứ tự tháng (01..12); %w trả về thứ trong tuần với 1 là Chủ nhật; randrange(0, 10, 2) có thể trả về số 10",
      "%B trả về tên tháng đầy đủ bằng tiếng Anh (ví dụ 'December'); %w trả về thứ trong tuần từ 0..6 với 0 là Chủ nhật (Sunday); randrange(0, 10, 2) chọn ngẫu nhiên một số trong {0, 2, 4, 6, 8}",
      "%B trả về tên thứ trong tuần; %w trả về số tuần trong năm; randrange(0, 10, 2) trả về số thực",
      "randrange(0, 10, 2) giống hệt randint(0, 10) và lấy cả biên trên 10"
    ],
    correctIndex: 1,
    explanation: "Trong `strftime()`: `%B` là tên tháng đầy đủ (Full month name, ví dụ January..December; còn `%b` là viết tắt Jan..Dec); `%w` là thứ trong tuần dạng số 0..6 trong đó `0` là Chủ nhật (Sunday), `1` là Thứ Hai... Hàm `random.randrange(0, 10, 2)` hoạt động giống `range(0, 10, 2)` (KHÔNG bao gồm biên trên 10, khác `randint(a, b)` có lấy `b`), nên chỉ chọn trong {0, 2, 4, 6, 8}.",
    slideRef: "Chương 5 - Slide Module datetime & random"
  },

  // =========================================================================
  // CHƯƠNG 6: THƯ VIỆN NUMPY (11 CÂU)
  // =========================================================================
  {
    id: "q55",
    chapterId: "ch6-numpy",
    difficulty: "Bẫy đề thi",
    question: "Cho mảng 2 chiều X có kích thước (3, 4) (3 hàng, 4 cột). Khi gọi np.sum(X, axis=0) và np.sum(X, axis=1, keepdims=True), kích thước (shape) kết quả lần lượt là gì?",
    code: String.raw`import numpy as np
X = np.ones((3, 4))
s0 = np.sum(X, axis=0)
s1 = np.sum(X, axis=1, keepdims=True)
print(s0.shape, s1.shape)`,
    options: [
      "(3,) và (4, 1)",
      "(4,) và (3, 1)",
      "(1, 4) và (3,)",
      "(3, 4) và (3, 4)"
    ],
    correctIndex: 1,
    explanation: "Quy tắc vàng về `axis` trong NumPy: chiều nào được chỉ định trong `axis` thì chiều đó sẽ bị thu gọn (collapse). Với shape `(3, 4)`: `axis=0` tính dọc theo các hàng (gom từng cột) nên chiều 3 biến mất, còn shape `(4,)`. `axis=1` tính ngang theo các cột (gom từng hàng) nên chiều 4 bị thu gọn, và nhờ `keepdims=True` chiều đó được giữ lại thành 1 -> shape `(3, 1)` thuận tiện cho broadcasting.",
    slideRef: "Chương 6 - Slide Quy tắc axis=0, axis=1 & keepdims=True"
  },
  {
    id: "q56",
    chapterId: "ch6-numpy",
    difficulty: "Cơ bản",
    question: "Sự khác nhau khi truyền mảng 1D và mảng 2D vào hàm np.diag() cùng với hàm np.eye() là gì?",
    code: String.raw`import numpy as np
I = np.eye(3)
D = np.diag([1, 2, 3])
v = np.diag(D)`,
    options: [
      "np.eye(3) tạo ma trận toàn số 1; np.diag() chỉ nhận mảng 2D",
      "np.eye(3) tạo ma trận đơn vị 3x3; np.diag([1,2,3]) tạo ma trận đường chéo 3x3 từ vector 1D, còn np.diag(D) trích xuất vector đường chéo chính [1, 2, 3] từ ma trận 2D",
      "np.diag([1,2,3]) trả về một số vô hướng bằng tổng đường chéo là 6",
      "np.eye(3) và np.arange(3) cho kết quả giống nhau"
    ],
    correctIndex: 1,
    explanation: "`np.eye(N)` tạo ma trận đơn vị NxN (đường chéo chính bằng 1, còn lại bằng 0). Hàm `np.diag()` có tính hai chiều rất tiện lợi: nếu đầu vào là vector 1D, nó dựng thành ma trận vuông đường chéo 2D; nếu đầu vào là ma trận 2D, nó trích xuất các phần tử trên đường chéo thành mảng 1D.",
    slideRef: "Chương 6 - Slide Khởi tạo mảng arange, eye, diag"
  },
  {
    id: "q57",
    chapterId: "ch6-numpy",
    difficulty: "Cơ bản",
    question: "Để lưu một mảng NumPy duy nhất ra file nhị phân `.npy`, lưu nhiều mảng vào một file nén/gộp `.npz`, và lưu ra file văn bản đọc được bằng mắt thường, ta lần lượt dùng bộ hàm nào?",
    code: null,
    options: [
      "np.save() (.npy), np.savez() (.npz), và np.savetxt() (.txt/.csv)",
      "np.dump() (.npy), np.dumpz() (.npz), và np.writetxt() (.txt)",
      "np.savetxt() (.npy), np.save() (.npz), và np.tofile() (.csv)",
      "np.export() cho cả ba định dạng trên"
    ],
    correctIndex: 0,
    explanation: "Trong NumPy: `np.save('file.npy', arr)` lưu 1 mảng ở định dạng nhị phân chuẩn `.npy` (đọc bằng `np.load`); `np.savez('file.npz', a=arr1, b=arr2)` đóng gói nhiều mảng có đặt tên vào 1 file `.npz`; `np.savetxt('file.txt', arr)` ghi mảng 1D/2D ra tệp văn bản (đọc bằng `np.loadtxt`).",
    slideRef: "Chương 6 - Slide Lưu và đọc mảng .npy, .npz, .txt"
  },
  {
    id: "q58",
    chapterId: "ch6-numpy",
    difficulty: "Vận dụng",
    question: "Cho ma trận 4x4 `X = np.arange(16).reshape(4, 4)`. Hai biểu thức truy xuất `X[1:3, 1:3]` và `X[[0, 2], :]` trả về các ma trận con nào?",
    code: String.raw`import numpy as np
X = np.arange(16).reshape(4, 4)
A = X[1:3, 1:3]
B = X[[0, 2], :]`,
    options: [
      "A là ma trận 2x2 [[5, 6], [9, 10]]; B là ma trận 2x4 gồm toàn bộ hàng 0 và hàng 2 của X",
      "A là ma trận 3x3 ở góc dưới phải; B chỉ lấy đúng 2 phần tử X[0,0] và X[2,2]",
      "A là [[5, 6, 7], [9, 10, 11]]; B là cột 0 và cột 2 của X",
      "Cả A và B đều có kích thước (2, 2)"
    ],
    correctIndex: 0,
    explanation: "`X` có hàng 0: `[0..3]`, hàng 1: `[4, 5, 6, 7]`, hàng 2: `[8, 9, 10, 11]`, hàng 3: `[12..15]`. Cắt lát `X[1:3, 1:3]` lấy hàng 1, 2 giao với cột 1, 2 -> `[[5, 6], [9, 10]]` (2x2). Fancy Indexing `X[[0, 2], :]` truyền danh sách chỉ số hàng `[0, 2]` và dấu `:` lấy mọi cột -> ma trận 2x4 gồm hàng 0 và hàng 2.",
    slideRef: "Chương 6 - Slide Slicing & Fancy Indexing ma trận"
  },
  {
    id: "q59",
    chapterId: "ch6-numpy",
    difficulty: "Cơ bản",
    question: "Ý nghĩa của số `-1` trong câu lệnh `arr.reshape(2, -1)` khi `arr` là mảng 1 chiều gồm 12 phần tử là gì?",
    code: String.raw`import numpy as np
arr = np.arange(12)
M = arr.reshape(2, -1)
print(M.shape)`,
    options: [
      "Loại bỏ cột cuối cùng của ma trận",
      "Đảo ngược thứ tự các phần tử trong mỗi hàng",
      "Yêu cầu NumPy tự động tính kích thước chiều còn lại (12 / 2 = 6), tạo ra ma trận có shape (2, 6)",
      "Phát sinh lỗi ValueError vì kích thước chiều không được âm"
    ],
    correctIndex: 2,
    explanation: "Trong `reshape()`, ta được phép đặt tối đa một chiều bằng `-1` làm chiều ẩn. NumPy sẽ dựa vào tổng số phần tử không đổi của mảng gốc (12) chia cho tích các chiều đã biết (2) để tự suy ra chiều đó bằng `6`, cho kết quả shape `(2, 6)`.",
    slideRef: "Chương 6 - Slide Biến đổi hình dạng reshape(2, -1)"
  },
  {
    id: "q60",
    chapterId: "ch6-numpy",
    difficulty: "Vận dụng",
    question: "Cho hai ma trận A và B cùng có kích thước `(2, 3)`. Khi ghép chúng bằng `np.vstack((A, B))`, `np.hstack((A, B))` và `np.dstack((A, B))`, kích thước (shape) thu được lần lượt là gì?",
    code: String.raw`import numpy as np
A = np.zeros((2, 3))
B = np.ones((2, 3))
print(np.vstack((A, B)).shape, np.hstack((A, B)).shape, np.dstack((A, B)).shape)`,
    options: [
      "(2, 6), (4, 3), và (2, 3, 2)",
      "(4, 3), (2, 6), và (2, 3, 2)",
      "(4, 3), (2, 6), và (2, 2, 3)",
      "(2, 3, 2), (4, 3), và (2, 6)"
    ],
    correctIndex: 1,
    explanation: "`vstack` (vertical stack) xếp chồng theo chiều dọc (thêm hàng, giống `concatenate` theo `axis=0` cho mảng 2D) -> `(4, 3)`. `hstack` (horizontal stack) ghép nối theo chiều ngang (thêm cột, giống `axis=1`) -> `(2, 6)`. `dstack` (depth stack) ghép theo chiều sâu thứ ba (`axis=2`, giống ghép các kênh màu ảnh) -> `(2, 3, 2)`.",
    slideRef: "Chương 6 - Slide Ghép mảng concatenate, vstack, hstack, dstack"
  },
  {
    id: "q61",
    chapterId: "ch6-numpy",
    difficulty: "Bẫy đề thi",
    question: "Cho hai mảng NumPy 2D vuông `A` và `B` kích thước 2x2. Sự khác biệt giữa `A * B` và `A @ B` là gì?",
    code: String.raw`import numpy as np
A = np.array([[1, 2], [3, 4]])
B = np.array([[2, 0], [1, 2]])
print((A * B)[0, 0], (A @ B)[0, 0])`,
    options: [
      "A * B là nhân ma trận đại số tuyến tính; A @ B là nhân từng phần tử tương ứng",
      "A * B nhân từng cặp phần tử cùng vị trí (Hadamard: [0,0] = 2); A @ B là tích ma trận đại số tuyến tính (dot/matmul: [0,0] = 1*2 + 2*1 = 4)",
      "Cả A * B và A @ B đều cho kết quả tích ma trận giống hệt nhau",
      "Toán tử @ không tồn tại trong Python, phải dùng np.cross(A, B)"
    ],
    correctIndex: 1,
    explanation: "Trong NumPy `ndarray`, toán tử `*` luôn thực hiện nhân từng phần tử tương ứng (element-wise / tích Hadamard), nên `(A * B)[0, 0] = 1 * 2 = 2`. Để nhân hai ma trận theo quy tắc hàng nhân cột của Đại số tuyến tính, phải dùng toán tử `@` (hoặc `np.matmul(A, B)` / `np.dot(A, B)`), khi đó `(A @ B)[0, 0] = 1*2 + 2*1 = 4`.",
    slideRef: "Chương 6 - Slide Phép nhân A @ B vs A * B (# ... ?)"
  },
  {
    id: "q62",
    chapterId: "ch6-numpy",
    difficulty: "Vận dụng",
    question: "Khi một ma trận `A` bị suy biến (`np.linalg.det(A) == 0` hoặc ma trận không vuông) khiến `np.linalg.inv(A)` thất bại, hàm nào trong `np.linalg` dùng để tính ma trận giả nghịch đảo Moore-Penrose, và hàm nào tính tổng các phần tử trên đường chéo chính?",
    code: null,
    options: [
      "np.linalg.pinv(A) tính giả nghịch đảo; np.trace(A) tính vết (tổng đường chéo chính)",
      "np.linalg.pseudo(A) tính giả nghịch đảo; np.linalg.det(A) tính tổng đường chéo chính",
      "np.linalg.solve(A) tính giả nghịch đảo; np.diag_sum(A) tính vết",
      "np.linalg.norm(A) tính giả nghịch đảo; np.rank(A) tính vết"
    ],
    correctIndex: 0,
    explanation: "`np.linalg.pinv(A)` (pseudo-inverse) tính ma trận giả nghịch đảo Moore-Penrose bằng phân rã SVD, luôn tồn tại ngay cả khi ma trận không khả nghịch hoặc không vuông. `np.trace(A)` tính vết (trace) của ma trận, tức tổng các phần tử nằm trên đường chéo chính; còn `np.linalg.det(A)` tính định thức.",
    slideRef: "Chương 6 - Slide Đại số tuyến tính pinv, det, trace"
  },
  {
    id: "q63",
    chapterId: "ch6-numpy",
    difficulty: "Vận dụng",
    question: "Giá trị trả về của lệnh tính chuẩn Frobenius `np.linalg.norm(M, ord='fro')` trên ma trận dưới đây là bao nhiêu?",
    code: String.raw`import numpy as np
M = np.array([[1, 2], [2, 4]])
print(np.linalg.norm(M, ord='fro'))`,
    options: [
      "9.0",
      "5.0",
      "25.0",
      "6.0"
    ],
    correctIndex: 1,
    explanation: "Chuẩn Frobenius (`ord='fro'`, cũng là chuẩn mặc định cho ma trận 2D trong `np.linalg.norm`) được định nghĩa bằng căn bậc hai của tổng bình phương mọi phần tử trong ma trận: `sqrt(1^2 + 2^2 + 2^2 + 4^2) = sqrt(1 + 4 + 4 + 16) = sqrt(25) = 5.0`.",
    slideRef: "Chương 6 - Slide Chuẩn vector & ma trận linalg.norm"
  },
  {
    id: "q64",
    chapterId: "ch6-numpy",
    difficulty: "Bẫy đề thi",
    question: "Sự khác nhau cốt lõi giữa hai hàm `np.minimum(A, B)` và `np.min(A)` trong NumPy là gì?",
    code: String.raw`import numpy as np
A = np.array([1, 5, 3])
B = np.array([4, 2, 6])
print(np.minimum(A, B), np.min(A))`,
    options: [
      "Hoàn toàn giống nhau, cả hai đều trả về số nhỏ nhất là 1",
      "np.minimum(A, B) so sánh từng cặp phần tử tương ứng giữa 2 mảng trả về mảng [1, 2, 3]; còn np.min(A) tìm giá trị nhỏ nhất bên trong 1 mảng A trả về 1",
      "np.minimum(A, B) trả về chỉ số của số nhỏ nhất; np.min(A) trả về giá trị nhỏ nhất",
      "np.min(A, B) mới là hàm so sánh 2 mảng, còn np.minimum(A) dùng cho 1 mảng"
    ],
    correctIndex: 1,
    explanation: "Đây là bẫy tên hàm rất hay gặp: `np.minimum(A, B)` (và `np.maximum(A, B)`) là hàm hai ngôi so sánh element-wise giữa hai mảng `A` và `B` -> `[min(1,4), min(5,2), min(3,6)] = [1, 2, 3]`. Trong khi đó `np.min(A)` (bí danh của `np.amin(A)`) tìm phần tử nhỏ nhất của một mảng `A` (theo toàn mảng hoặc theo `axis` chỉ định).",
    slideRef: "Chương 6 - Slide Phân biệt np.minimum vs np.min (# ... ?)"
  },
  {
    id: "q65",
    chapterId: "ch6-numpy",
    difficulty: "Vận dụng",
    question: "Cho mảng `scores = np.array([70, 95, 80])`. Kết quả của `np.argmax(scores)` và `np.argsort(scores)` lần lượt là gì?",
    code: String.raw`import numpy as np
scores = np.array([70, 95, 80])
print(np.argmax(scores), np.argsort(scores))`,
    options: [
      "95 và [70, 80, 95]",
      "1 và [0, 2, 1]",
      "1 và [1, 2, 0]",
      "2 và [0, 1, 2]"
    ],
    correctIndex: 1,
    explanation: "`np.argmax(scores)` trả về CHỈ SỐ (index) của phần tử lớn nhất (95 nằm ở chỉ số `1`). `np.argsort(scores)` trả về mảng các CHỈ SỐ sao cho khi lấy theo thứ tự đó ta được mảng tăng dần: nhỏ nhất là 70 (chỉ số `0`), tiếp theo là 80 (chỉ số `2`), lớn nhất là 95 (chỉ số `1`) -> `[0, 2, 1]`.",
    slideRef: "Chương 6 - Slide Hàm argmax, argmin & argsort"
  },

  // =========================================================================
  // CHƯƠNG 7: THƯ VIỆN MATPLOTLIB 2D & 3D (10 CÂU)
  // =========================================================================
  {
    id: "q66",
    chapterId: "ch7-matplotlib",
    difficulty: "Bẫy đề thi",
    question: "Trong bảng mã màu viết tắt 1 ký tự của Matplotlib, các ký tự `'b'`, `'k'`, `'m'` và `'c'` lần lượt biểu diễn những màu nào?",
    code: null,
    options: [
      "'b': Black (Đen), 'k': Khaki, 'm': Maroon, 'c': Coral",
      "'b': Blue (Xanh dương), 'k': Black (Đen), 'm': Magenta (Hồng tím), 'c': Cyan (Xanh lơ)",
      "'b': Brown (Nâu), 'k': Black (Đen), 'm': Magenta (Hồng tím), 'c': Crimson",
      "'b': Blue (Xanh dương), 'k': Cyan, 'm': Mint, 'c': Charcoal (Đen)"
    ],
    correctIndex: 1,
    explanation: "Bẫy kinh điển trong Matplotlib: chữ `'b'` là **Blue** (Xanh dương), còn màu **Đen (Black)** phải lấy chữ cái cuối là `'k'` (theo hệ màu CMYK để không trùng với Blue)! Ngoài ra `'r'` = Red, `'g'` = Green, `'c'` = Cyan, `'m'` = Magenta, `'y'` = Yellow, `'w'` = White.",
    slideRef: "Chương 7 - Slide Bảng mã màu Matplotlib (# ... ?)"
  },
  {
    id: "q67",
    chapterId: "ch7-matplotlib",
    difficulty: "Cơ bản",
    question: "Khi gọi `plt.plot(x, y, 'kD-.')`, chuỗi định dạng rút gọn (format string) `'kD-.'` quy định đồ thị được vẽ như thế nào?",
    code: String.raw`import matplotlib.pyplot as plt
plt.plot([1, 2, 3], [4, 5, 6], 'kD-.')`,
    options: [
      "Màu xanh dương, điểm đánh dấu hình tròn ('o'), đường nét đứt ('--')",
      "Màu đen ('k'), điểm đánh dấu hình thoi/kim cương ('D' - Diamond), kiểu đường gạch-chấm ('-.')",
      "Màu đen ('k'), điểm đánh dấu hình lục giác ('H'), kiểu đường chấm chấm (':')",
      "Màu tím ('m'), điểm đánh dấu hình vuông ('s'), đường nét liền ('-')"
    ],
    correctIndex: 1,
    explanation: "Chuỗi format `[color][marker][linestyle]` kết hợp 3 thành phần: `'k'` là màu Đen (Black); `'D'` là marker hình thoi (Diamond; khác với `'o'` tròn, `'s'` vuông, `'H'` lục giác); `'-.'` là đường gạch-chấm (dash-dot; khác với `'--'` nét đứt, `':'` nét chấm, `'-'` nét liền).",
    slideRef: "Chương 7 - Slide Bảng mã Marker & Linestyle"
  },
  {
    id: "q68",
    chapterId: "ch7-matplotlib",
    difficulty: "Vận dụng",
    question: "Theo 5 lưu ý nguyên tắc trực quan hóa trong slide bài giảng, khi nào NÊN và KHÔNG NÊN sử dụng biểu đồ tròn (`plt.pie`)?",
    code: null,
    options: [
      "Nên dùng cho trên 15 danh mục và bật hiệu ứng 3D nghiêng để biểu đồ đẹp mắt hơn",
      "Chỉ nên dùng khi thể hiện tỷ trọng phần trăm (tổng 100%) với ít thành phần (dưới 6 nhóm), tránh vẽ Pie 3D vì góc nghiêng làm sai lệch nhận thức diện tích, và không dùng khi các lát cắt có tỷ lệ quá xấp xỉ nhau",
      "Biểu đồ tròn phù hợp nhất để biểu diễn xu hướng biến thiên liên tục theo thời gian",
      "Biểu đồ tròn dùng để kiểm tra phân phối chuẩn của dữ liệu số liên tục thay cho Histogram"
    ],
    correctIndex: 1,
    explanation: "5 lưu ý quan trọng khi vẽ Pie Chart trong giáo trình: (1) Tổng các phần phải mang ý nghĩa 100% của một chỉnh thể; (2) Số lượng thành phần ít (tốt nhất < 6 nhóm, nhiều hơn sẽ rối mắt - nên chuyển sang Bar chart); (3) Tránh dùng hiệu ứng 3D làm méo tỷ lệ góc/diện tích; (4) Tránh dùng khi các phần có giá trị quá sát nhau khó phân biệt bằng mắt; (5) Sắp xếp các lát cắt theo thứ tự hợp lý kèm nhãn `autopct`.",
    slideRef: "Chương 7 - Slide 5 lưu ý khi dùng Pie Chart"
  },
  {
    id: "q69",
    chapterId: "ch7-matplotlib",
    difficulty: "Vận dụng",
    question: "Mục đích sử dụng chuẩn xác của 4 hàm vẽ biểu đồ `plt.bar`, `plt.hist`, `plt.scatter` và `plt.stackplot` lần lượt là gì?",
    code: null,
    options: [
      "bar: so sánh các danh mục rời rạc (cột ghép dịch trục x ± width); hist: phân phối tần suất theo khoảng chia (bins); scatter: tương quan phân tán giữa 2 biến (x, y); stackplot: biểu đồ miền chồng thể hiện sự đóng góp theo thời gian",
      "bar và hist hoàn toàn giống nhau; scatter nối các điểm bằng đường thẳng; stackplot vẽ cột chồng",
      "hist dùng cho dữ liệu chữ phân loại; bar dùng để chia bins cho dữ liệu liên tục",
      "scatter dùng để vẽ biểu đồ tròn tách lát; stackplot dùng để vẽ lưới 3D"
    ],
    correctIndex: 0,
    explanation: "`plt.bar()` so sánh độ lớn các nhóm rời rạc (muốn vẽ cột ghép nhiều chuỗi dữ liệu phải tịnh tiến vị trí hoành độ `x - w/2`, `x + w/2`). `plt.hist()` chia miền dữ liệu liên tục thành các khoảng `bins` để đếm tần suất phân phối. `plt.scatter()` biểu diễn đám mây điểm để quan sát mối tương quan giữa 2 biến. `plt.stackplot()` vẽ biểu đồ vùng chồng theo trục thời gian.",
    slideRef: "Chương 7 - Slide Các dạng biểu đồ 2D (Bar, Hist, Scatter, Stackplot)"
  },
  {
    id: "q70",
    chapterId: "ch7-matplotlib",
    difficulty: "Vận dụng",
    question: "Trong hàm chú thích `plt.annotate('Cực đại', xy=(2, 10), xytext=(3, 12), arrowprops=dict(facecolor='black'))`, hai tham số `xy` và `xytext` đóng vai trò gì, và cách viết công thức toán học TeX trong tiêu đề là gì?",
    code: String.raw`plt.title(r'$\alpha > \beta$')
plt.annotate('Đỉnh', xy=(2, 10), xytext=(3, 12), arrowprops=dict(arrowstyle='->'))`,
    options: [
      "xy là tọa độ đặt dòng chữ 'Đỉnh'; xytext là tọa độ đầu mũi tên trỏ vào trên đồ thị",
      "xy là tọa độ điểm cần chú thích trên đồ thị (đầu mũi tên trỏ tới); xytext là tọa độ đặt văn bản chú thích (gốc mũi tên); công thức TeX đặt trong chuỗi thô r'$...$'",
      "xy và xytext là chiều rộng và chiều cao của khung hộp thoại chú thích",
      "Matplotlib không hỗ trợ ký hiệu toán học LaTeX/TeX nếu không cài Microsoft Word"
    ],
    correctIndex: 1,
    explanation: "Trong `plt.annotate()`: `xy` là tọa độ điểm dữ liệu cần chỉ mũi tên vào, còn `xytext` là vị trí đặt chuỗi văn bản chú thích (nếu không có `xytext`, chữ sẽ đè ngay tại `xy`). Matplotlib tích hợp sẵn bộ dựng MathText nên dùng raw string cặp dấu đô-la `r'$\\alpha > \\beta$'` sẽ hiển thị ký hiệu toán học chuẩn đẹp mà không bị lỗi ký tự thoát `\\a`, `\\b`.",
    slideRef: "Chương 7 - Slide Chú thích annotate() & Công thức TeX"
  },
  {
    id: "q71",
    chapterId: "ch7-matplotlib",
    difficulty: "Bẫy đề thi",
    question: "Câu lệnh `plt.subplot(2, 3, (3, 6))` tạo ra một khung đồ thị con nằm ở vị trí nào trên cửa sổ Figure?",
    code: String.raw`import matplotlib.pyplot as plt
plt.subplot(2, 3, 1)
plt.subplot(2, 3, (3, 6))`,
    options: [
      "Chia lưới 3 hàng 2 cột, lấy ô số 3 và ô số 6 rời nhau",
      "Chia lưới 2 hàng 3 cột (đánh số 1, 2, 3 ở hàng trên; 4, 5, 6 ở hàng dưới), tạo một đồ thị con gộp trải dài từ ô số 3 xuống ô số 6 (chiếm toàn bộ cột thứ 3 của cả 2 hàng)",
      "Tạo ra 18 đồ thị con có kích thước 3x6",
      "Phát sinh lỗi TypeError vì đối số thứ 3 của subplot() bắt buộc phải là một số nguyên đơn lẻ"
    ],
    correctIndex: 1,
    explanation: "Trong `plt.subplot(nrows, ncols, index)`, lưới 2 hàng x 3 cột được đánh số từ 1 từ trái qua phải, từ trên xuống dưới: Hàng 1 gồm (1, 2, 3), Hàng 2 gồm (4, 5, 6). Khi truyền một tuple `(start, stop)` là `(3, 6)`, Matplotlib gộp khung chữ nhật từ ô góc trên trái `3` đến ô góc dưới phải `6`, tức chiếm trọn cột bên phải suốt cả 2 hàng.",
    slideRef: "Chương 7 - Slide Bố cục subplot(2, 3, (3, 6)) (# ... ?)"
  },
  {
    id: "q72",
    chapterId: "ch7-matplotlib",
    difficulty: "Vận dụng",
    question: "Tham số `sharex=True` trong `fig, axs = plt.subplots(2, sharex=True)` và hàm `plt.subplot2grid((3, 3), (0, 0), colspan=2, rowspan=2)` có tác dụng gì?",
    code: null,
    options: [
      "sharex=True ép hai đồ thị có cùng trục tung Y; subplot2grid đánh chỉ số bắt đầu từ 1 giống subplot()",
      "sharex=True giúp 2 đồ thị con xếp dọc dùng chung một thang đo trục hoành X (ẩn nhãn X lặp lại ở đồ thị trên); subplot2grid chia lưới 3x3 đánh chỉ số từ (0, 0) và cho phép một ô mở rộng 2 hàng x 2 cột",
      "sharex=True gộp 2 đồ thị con thành 1 đồ thị duy nhất",
      "subplot2grid chỉ dùng được cho đồ thị 3D"
    ],
    correctIndex: 1,
    explanation: "`plt.subplots(2, sharex=True)` tạo 2 trục đồ thị xếp thành 2 hàng đồng bộ trục X (khi phóng to hoặc đối chiếu theo thời gian rất trực quan). `plt.subplot2grid(shape, loc, rowspan, colspan)` dùng tọa độ chỉ số gốc 0 `(row, col)` giống mảng 2D Python để thiết kế bố cục đồ thị không đều linh hoạt.",
    slideRef: "Chương 7 - Slide subplots(sharex=True) & subplot2grid"
  },
  {
    id: "q73",
    chapterId: "ch7-matplotlib",
    difficulty: "Cơ bản",
    question: "Để khởi tạo hệ trục tọa độ không gian 3 chiều và vẽ đường cong 3D trong Matplotlib, ta sử dụng cú pháp nào?",
    code: String.raw`import matplotlib.pyplot as plt
fig = plt.figure()
ax = plt.axes(projection='3d')`,
    options: [
      "ax = plt.axes(projection='3d') (hoặc fig.add_subplot(111, projection='3d')) rồi gọi ax.plot3D(x, y, z)",
      "plt.plot_3d_mode(True) rồi gọi plt.line(x, y, z)",
      "ax = plt.subplot3D() rồi gọi plt.draw3d(x, y, z)",
      "Matplotlib chỉ vẽ được đồ thị 2D, muốn vẽ 3D bắt buộc phải cài thêm OpenGL ngoài"
    ],
    correctIndex: 0,
    explanation: "Bộ công cụ `mpl_toolkits.mplot3d` được tích hợp sẵn trong Matplotlib: chỉ cần truyền tham số `projection='3d'` vào `plt.axes()` hoặc `fig.add_subplot()`. Sau đó trên đối tượng trục `ax`, ta gọi `ax.plot3D(x, y, z)` cho đường 3D và `ax.scatter3D(x, y, z)` cho đám mây điểm 3D.",
    slideRef: "Chương 7 - Slide Khởi tạo đồ thị 3D projection='3d'"
  },
  {
    id: "q74",
    chapterId: "ch7-matplotlib",
    difficulty: "Vận dụng",
    question: "Khi vẽ bề mặt 3D $z = f(x, y)$, sự khác biệt giữa 4 phương thức `plot_surface`, `plot_wireframe`, `contour3D` và `plot_trisurf` là gì?",
    code: null,
    options: [
      "plot_surface vẽ mặt tô màu đặc trên lưới 2D meshgrid; plot_wireframe vẽ mặt khung dây lưới; contour3D vẽ các đường đồng mức 3D; plot_trisurf nối lưới tam giác cho tập điểm (x, y, z) rời rạc 1D không nằm trên lưới đều",
      "plot_trisurf bắt buộc đầu vào X, Y, Z phải là ma trận 2D tạo từ np.meshgrid",
      "plot_wireframe tự động tô dải màu cmap='jet' kín các ô mặt phẳng",
      "Cả 4 phương thức đều nhận đầu vào là 3 số thực vô hướng"
    ],
    correctIndex: 0,
    explanation: "Ba hàm `plot_surface(X, Y, Z)`, `plot_wireframe(X, Y, Z)` và `contour3D(X, Y, Z)` đều yêu cầu `X, Y, Z` là các mảng lưới 2 chiều (thường tạo từ `X, Y = np.meshgrid(x, y)`): `plot_surface` tô kín các mảnh bề mặt, `plot_wireframe` chỉ vẽ khung lưới dây, `contour3D` vẽ lát cắt đồng mức. Riêng `plot_trisurf(x, y, z)` dùng thuật toán tam giác hóa Delaunay để vẽ mặt từ các mảng tọa độ 1D rời rạc bất kỳ.",
    slideRef: "Chương 7 - Slide Vẽ mặt 3D surface, wireframe, contour3D, trisurf"
  },
  {
    id: "q75",
    chapterId: "ch7-matplotlib",
    difficulty: "Vận dụng",
    question: "Trong bài toán vẽ mặt cong 3D với `surf = ax.plot_surface(X, Y, Z, cmap='jet', vmin=-5, vmax=5)`, các tham số `cmap='jet'`, `vmin=-5, vmax=5` và `fig.colorbar(surf)` có ý nghĩa gì?",
    code: String.raw`surf = ax.plot_surface(X, Y, Z, cmap='jet', vmin=-5, vmax=5)
fig.colorbar(surf)`,
    options: [
      "vmin và vmax cắt bỏ hoàn toàn mọi điểm hình học có tọa độ Z nằm ngoài đoạn [-5, 5]",
      "cmap='jet' chọn bảng dải màu cầu vồng (từ xanh lam lạnh đến đỏ nóng); vmin=-5, vmax=5 cố định miền ánh xạ giá trị Z vào thang màu; fig.colorbar(surf) hiển thị thanh chú giải thang màu bên cạnh đồ thị",
      "vmin và vmax dùng để đặt giới hạn góc xoay camera từ -5 độ đến 5 độ",
      "cmap='jet' tăng tốc độ dựng hình phần cứng GPU nhanh gấp 5 lần"
    ],
    correctIndex: 1,
    explanation: "Khi vẽ `plot_surface`, `cmap='jet'` ánh xạ độ cao `Z` sang phổ màu từ xanh dương đậm (giá trị thấp) -> lục -> vàng -> đỏ đậm (giá trị cao). `vmin=-5` và `vmax=5` neo cố định biên dưới và biên trên của thang ánh xạ màu (không cắt hình học bề mặt, các điểm `Z > 5` sẽ nhận màu cực đại ở mức 5), rất hữu ích khi gắn `fig.colorbar(surf)` hoặc so sánh hai nhánh của mặt Hyperboloid trên cùng một thang màu.",
    slideRef: "Chương 7 - Slide Bài tập vẽ mặt 3D Hyperboloid với cmap='jet'"
  }
];

window.CODE_EXERCISES = [
  // =========================================================================
  // 14 BÀI TẬP THỰC HÀNH / TỰ LUẬN CODE TỪ SLIDE GIÁO TRÌNH
  // =========================================================================
  {
    id: "ex01",
    chapterId: "ch1-branching",
    title: "Bài 1: Giải và biện luận phương trình bậc nhất ax + b = 0",
    prompt: "Viết chương trình nhập hai hệ số thực a, b (có sử dụng try-except để bắt lỗi nhập sai định dạng ValueError) và biện luận đầy đủ các trường hợp của phương trình ax + b = 0: vô số nghiệm, vô nghiệm, hoặc có nghiệm duy nhất x = -b/a (làm tròn 4 chữ số thập phân).",
    starterCode: String.raw`# Nhập hệ số a, b và biện luận phương trình a*x + b = 0
try:
    a = float(input("Nhập hệ số a: "))
    b = float(input("Nhập hệ số b: "))
    # TODO: Viết cấu trúc if - elif - else biện luận nghiệm tại đây
    
except ValueError:
    print("Lỗi: Vui lòng nhập đúng định dạng số thực!")`,
    solutionCode: String.raw`try:
    a = float(input("Nhập hệ số a: "))
    b = float(input("Nhập hệ số b: "))

    if a == 0:
        if b == 0:
            print("Phương trình có vô số nghiệm.")
        else:
            print("Phương trình vô nghiệm.")
    else:
        x = -b / a
        # Tránh in -0.0000 khi b == 0
        if x == 0:
            x = 0.0
        print(f"Phương trình có nghiệm duy nhất x = {x:.4f}")
except ValueError:
    print("Lỗi: Vui lòng nhập đúng định dạng số thực!")`,
    explanation: "Cần kiểm tra a == 0 trước khi thực hiện phép chia -b / a để tránh ngoại lệ ZeroDivisionError. Khi a == 0, xét tiếp b == 0 (0x + 0 = 0 luôn đúng -> vô số nghiệm) hoặc b != 0 (vô nghiệm). Khối try-except ValueError bảo vệ chương trình khi người dùng nhập chữ thay vì số."
  },
  {
    id: "ex02",
    chapterId: "ch1-branching",
    title: "Bài 2: Xử lý sai số dấu phẩy động với thư viện Decimal",
    prompt: "Minh họa sự khác biệt giữa phép cộng float (1.1 + 2.2 == 3.3) và phép cộng chính xác bằng decimal.Decimal. Sau đó thiết lập độ chính xác getcontext().prec = 10 để tính tổng S = 1/3 + 1/7 bằng kiểu Decimal.",
    starterCode: String.raw`from decimal import Decimal, getcontext

# 1. So sánh float thường vs Decimal truyền chuỗi
print("Float 1.1 + 2.2 == 3.3:", 1.1 + 2.2 == 3.3)

# TODO: Dùng Decimal('1.1'), Decimal('2.2'), Decimal('3.3') để kiểm tra đẳng thức
# TODO: Đặt getcontext().prec = 10 và tính Decimal('1')/Decimal('3') + Decimal('1')/Decimal('7')
`,
    solutionCode: String.raw`from decimal import Decimal, getcontext

# 1. So sánh float thường vs Decimal truyền chuỗi
print("Float 1.1 + 2.2 == 3.3:", 1.1 + 2.2 == 3.3)  # False

d_sum = Decimal('1.1') + Decimal('2.2')
print("Decimal('1.1') + Decimal('2.2') == Decimal('3.3'):", d_sum == Decimal('3.3'))  # True
print("Giá trị d_sum:", d_sum)

# 2. Cấu hình 10 chữ số có nghĩa cho phép chia Decimal
getcontext().prec = 10
s = Decimal('1') / Decimal('3') + Decimal('1') / Decimal('7')
print("Tổng 1/3 + 1/7 (prec=10):", s)  # 0.4761904762`,
    explanation: "Luôn khởi tạo Decimal bằng chuỗi ký tự như Decimal('1.1') thay vì Decimal(1.1) để không mang sai số nhị phân IEEE 754 từ kiểu float sang. Thiết lập getcontext().prec = 10 giúp kiểm soát chặt chẽ tổng số chữ số có nghĩa trong tính toán tài chính và khoa học."
  },
  {
    id: "ex03",
    chapterId: "ch2-list",
    title: "Bài 3: Thao tác List 1 chiều & Khởi tạo an toàn Ma trận 2 chiều",
    prompt: "Cho danh sách tên môn học ['python', ' Toán Cao Cấp ', 'AI', 'cấu trúc dữ liệu']. Hãy: (1) Tạo bản sao độc lập, chuẩn hóa xóa khoảng trắng thừa và sắp xếp không phân biệt hoa thường; (2) Khởi tạo đúng ma trận 2D kích thước 3x4 gồm toàn số 0 bằng List Comprehension (tránh lỗi [[0]*4]*3) rồi gán đường chéo chính bằng 1.",
    starterCode: String.raw`courses = ['python', ' Toán Cao Cấp ', 'AI', 'cấu trúc dữ liệu']

# TODO 1: Tạo list mới đã strip() từng phần tử và sort(key=str.lower)

# TODO 2: Tạo ma trận 3x4 độc lập các hàng, gán matrix[i][i] = 1 với i = 0, 1, 2 và in từng hàng
`,
    solutionCode: String.raw`courses = ['python', ' Toán Cao Cấp ', 'AI', 'cấu trúc dữ liệu']

# 1. Tạo bản sao đã chuẩn hóa khoảng trắng và sắp xếp không phân biệt hoa thường
clean_courses = [mon.strip() for mon in courses]
clean_courses.sort(key=str.lower)
print("Danh sách môn học đã sắp xếp:", clean_courses)

# 2. Khởi tạo đúng ma trận 3x4 (mỗi hàng là 1 list độc lập trong bộ nhớ)
rows, cols = 3, 4
matrix = [[0 for _ in range(cols)] for _ in range(rows)]
for i in range(min(rows, cols)):
    matrix[i][i] = 1

print("Ma trận 3x4 sau khi gán đường chéo:")
for row in matrix:
    print(row)`,
    explanation: "Nếu dùng [[0]*4]*3, cả 3 hàng đều trỏ chung tới 1 đối tượng list nên gán matrix[0][0] = 1 sẽ làm matrix[1][0] và matrix[2][0] biến thành 1 theo. Dùng List Comprehension [[0 for _ in range(cols)] for _ in range(rows)] tạo mới từng hàng độc lập. Khi sắp xếp chuỗi trộn lẫn chữ hoa/thường, key=str.lower đảm bảo thứ tự từ điển chuẩn."
  },
  {
    id: "ex04",
    chapterId: "ch3-tuple-set-dict",
    title: "Bài 4: Tuple Unpacking, Phép toán Tập hợp Set & Thống kê Dictionary",
    prompt: "Cho tuple gia_dinh = ('Tí', 'Tèo', 'Tũn', 'Tĩn'). Hãy giải nén 2 phần tử đầu vào Ti, Teo và phần còn lại vào AnhEm. Tiếp theo, cho 2 danh sách sinh viên đăng ký CLB Python và CLB AI, hãy dùng Set tìm: (a) SV tham gia cả 2 CLB, (b) SV chỉ tham gia đúng 1 trong 2 CLB, và dùng Dictionary đếm tần suất xuất hiện từng tên trong tổng danh sách.",
    starterCode: String.raw`gia_dinh = ('Tí', 'Tèo', 'Tũn', 'Tĩn')
clb_python = ['An', 'Bình', 'Chi', 'Dũng', 'An']
clb_ai = ['Chi', 'Dũng', 'Em', 'Giang']

# TODO 1: Unpacking gia_dinh với toán tử *
# TODO 2: Chuyển clb_python, clb_ai sang Set để tìm giao (&) và hiệu đối xứng (^)
# TODO 3: Dùng Dictionary đếm số lần xuất hiện của từng tên trong clb_python + clb_ai
`,
    solutionCode: String.raw`gia_dinh = ('Tí', 'Tèo', 'Tũn', 'Tĩn')
clb_python = ['An', 'Bình', 'Chi', 'Dũng', 'An']
clb_ai = ['Chi', 'Dũng', 'Em', 'Giang']

# 1. Giải nén Tuple với dấu *
(Ti, Teo, *AnhEm) = gia_dinh
print(f"Ti={Ti}, Teo={Teo}, AnhEm={AnhEm} (kiểu: {type(AnhEm).__name__})")

# 2. Các phép toán tập hợp trên Set
set_py = set(clb_python)
set_ai = set(clb_ai)
ca_hai = set_py & set_ai
chi_mot = set_py ^ set_ai
print("Tham gia cả 2 CLB:", ca_hai)
print("Chỉ tham gia đúng 1 CLB:", chi_mot)

# 3. Đếm tần suất bằng Dictionary và get()
tan_suat = {}
for ten in (clb_python + clb_ai):
    tan_suat[ten] = tan_suat.get(ten, 0) + 1
print("Tần suất xuất hiện:", tan_suat)`,
    explanation: "Toán tử *AnhEm khi unpacking luôn gom phần dư thành một list ['Tũn', 'Tĩn']. Chuyển danh sách sang Set tự động khử trùng lặp ('An' xuất hiện 2 lần trong clb_python chỉ còn 1), giao (&) tìm phần tử chung {'Chi', 'Dũng'}, hiệu đối xứng (^) tìm phần tử chỉ thuộc 1 bên {'An', 'Bình', 'Em', 'Giang'}. Mẫu dict.get(key, 0) + 1 là cách viết ngắn gọn, an toàn nhất để đếm tần suất mà không lo lỗi KeyError."
  },
  {
    id: "ex05",
    chapterId: "ch4-string",
    title: "Bài 5: Xử lý chuỗi bản ghi CSV với strip(), split(), join() và định dạng %",
    prompt: "Cho chuỗi dữ liệu nhiều dòng chứa danh sách mặt hàng dạng 'MãSP, Tên sản phẩm, Số lượng, Đơn giá'. Hãy tách từng dòng, loại bỏ khoảng trắng thừa, chuẩn hóa tên sản phẩm, tính thành tiền = Số lượng * Đơn giá và in bảng báo cáo căn khung tiêu đề bằng center(46, '=') kèm định dạng toán tử %.",
    starterCode: String.raw`raw_csv = """
  sp01 , bàn phím cơ , 2 , 850000
  sp02 , chuột không dây , 5 , 320000
  sp03 , màn hình 24 inch , 1 , 3450000
"""

# TODO: Tách dòng, tách dấu phẩy ',', chuẩn hóa mã IN HOA, tính thành tiền và in bảng
`,
    solutionCode: String.raw`raw_csv = """
  sp01 , bàn phím cơ , 2 , 850000
  sp02 , chuột không dây , 5 , 320000
  sp03 , màn hình 24 inch , 1 , 3450000
"""

print(" BẢNG KÊ HÓA ĐƠN ".center(50, "="))
tong_cong = 0.0

for line in raw_csv.strip().split("\n"):
    parts = [p.strip() for p in line.split(",")]
    ma_sp = parts[0].upper()
    ten_sp = parts[1].capitalize()
    so_luong = int(parts[2])
    don_gia = float(parts[3])
    thanh_tien = so_luong * don_gia
    tong_cong += thanh_tien

    # Ghép lại chuỗi chuẩn CSV và in định dạng %
    print("%-6s | %-18s | SL: %2d | %10.2f" % (ma_sp, ten_sp, so_luong, thanh_tien))

print("=" * 50)
print("TỔNG THANH TOÁN: %.2f VNĐ" % tong_cong)`,
    explanation: "Kết hợp raw_csv.strip().split('\\n') giúp bỏ dòng trống ở hai đầu trước khi tách từng bản ghi. Với mỗi bản ghi, [p.strip() for p in line.split(',')] làm sạch khoảng trắng quanh dấu phẩy. Trong định dạng %, dấu trừ như %-18s giúp căn trái chuỗi trong độ rộng 18 ký tự, còn %10.2f căn phải số thực với 2 chữ số thập phân."
  },
  {
    id: "ex06",
    chapterId: "ch5-function",
    title: "Bài 6: Hàm bậc cao handle(f, x) kết hợp Lambda và kiểm tra Số nguyên tố",
    prompt: "Viết hàm SoNguyenTo(n) trả về True nếu n là số nguyên tố, ngược lại trả về False. Sau đó định nghĩa hàm bậc cao handle(f, lst) nhận vào một hàm điều kiện f và danh sách số nguyên lst để trả về các phần tử thỏa f(x) == True. Hãy gọi handle() theo 2 cách: truyền hàm SoNguyenTo, và truyền biểu thức lambda để lọc các số chẵn chia hết cho 3.",
    starterCode: String.raw`import math

def SoNguyenTo(n):
    # TODO: Kiểm tra n có phải số nguyên tố hay không
    pass

def handle(f, lst):
    # TODO: Trả về danh sách các phần tử x trong lst sao cho f(x) là True
    pass

nums = [1, 2, 3, 6, 7, 11, 12, 15, 17, 18, 19, 24]
# TODO: Gọi handle với SoNguyenTo và với lambda
`,
    solutionCode: String.raw`import math

def SoNguyenTo(n):
    """Kiểm tra số nguyên n có phải là số nguyên tố hay không."""
    if n < 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    for i in range(3, int(math.sqrt(n)) + 1, 2):
        if n % i == 0:
            return False
    return True

def handle(f, lst):
    """Hàm bậc cao lọc các phần tử trong lst thỏa điều kiện hàm f."""
    return [x for x in lst if f(x)]

nums = [1, 2, 3, 6, 7, 11, 12, 15, 17, 18, 19, 24]

ds_nguyen_to = handle(SoNguyenTo, nums)
ds_chan_chia_3 = handle(lambda x: x % 2 == 0 and x % 3 == 0, nums)

print("Các số nguyên tố:", ds_nguyen_to)
print("Các số chẵn chia hết cho 3:", ds_chan_chia_3)
print("Tổng dùng lambda 2 tham số:", (lambda x, y: x + y)(7, 9))`,
    explanation: "Khi kiểm tra số nguyên tố, chỉ cần thử các ước số lẻ từ 3 đến int(math.sqrt(n)) giúp giảm độ phức tạp từ O(n) xuống O(sqrt(n)). Trong Python, hàm là đối tượng hạng nhất nên ta truyền trực tiếp tên hàm SoNguyenTo (không có ngoặc tròn) hoặc một biểu thức ẩn danh lambda vào tham số f của hàm handle()."
  },
  {
    id: "ex07",
    chapterId: "ch5-function",
    title: "Bài 7: Tính Giai thừa và số Fibonacci bằng Đệ quy an toàn",
    prompt: "Viết hàm đệ quy giai_thua(n) tính n! = n * (n - 1)! với điều kiện cơ sở 0! = 1! = 1 (nếu n < 0 thì chủ động raise ValueError), và hàm đệ quy có nhớ (hoặc đệ quy chuẩn) fibo(n) tính số Fibonacci thứ n. Kiểm tra kết quả với n = 6.",
    starterCode: String.raw`def giai_thua(n):
    # TODO: Kiểm tra n < 0 -> raise ValueError, điều kiện dừng n <= 1, và bước đệ quy
    pass

def fibo(n):
    # TODO: Tính số Fibonacci thứ n (F0 = 0, F1 = 1, Fn = Fn-1 + Fn-2)
    pass

print("6! =", giai_thua(6))
print("Dãy 7 số Fibonacci đầu:", [fibo(i) for i in range(7)])`,
    solutionCode: String.raw`def giai_thua(n):
    """Tính n! bằng đệ quy."""
    if not isinstance(n, int) or n < 0:
        raise ValueError("n phải là số nguyên không âm!")
    if n == 0 or n == 1:
        return 1
    return n * giai_thua(n - 1)

def fibo(n):
    """Tính số Fibonacci thứ n bằng đệ quy."""
    if n < 0:
        raise ValueError("Chỉ số n không được âm!")
    if n == 0:
        return 0
    if n == 1:
        return 1
    return fibo(n - 1) + fibo(n - 2)

print("6! =", giai_thua(6))  # 720
print("Dãy 7 số Fibonacci đầu:", [fibo(i) for i in range(7)])  # [0, 1, 1, 2, 3, 5, 8]`,
    explanation: "Mọi hàm đệ quy bắt buộc phải có: (1) Điều kiện dừng cơ sở (base case: n == 0 hoặc n == 1) để ngăn đệ quy vô hạn gây lỗi RecursionError (vượt quá giới hạn ~1000 lần gọi trên Call Stack LIFO), và (2) Bước gọi đệ quy tiến dần về điều kiện cơ sở (n - 1)."
  },
  {
    id: "ex08",
    chapterId: "ch6-numpy",
    title: "Bài 8: Truy xuất Ma trận NumPy 4x4 (Đúng đề Slide 21: câu a, b, c, d, e)",
    prompt: "Cho ma trận X = np.array([[1, 2, 3, 4], [4, 5, 6, 2], [7, 8, 9, 1], [2, 5, 1, 5]]) trong Slide 21 bài giảng NumPy. Hãy viết biểu thức truy xuất (Slicing / Fancy Indexing) để lấy chính xác các kết quả sau:\na. [[2, 3], [5, 6]]\nb. [[1, 3], [4, 6], [7, 9]]\nc. [1, 5, 9, 5]\nd. [[1, 4], [4, 2]]\ne. [[2, 3], [5, 6], [8, 9], [5, 1]]",
    starterCode: String.raw`import numpy as np

X = np.array([[1, 2, 3, 4],
              [4, 5, 6, 2],
              [7, 8, 9, 1],
              [2, 5, 1, 5]])

# a. [[2, 3], [5, 6]]
# b. [[1, 3], [4, 6], [7, 9]]
# c. [1, 5, 9, 5]
# d. [[1, 4], [4, 2]]
# e. [[2, 3], [5, 6], [8, 9], [5, 1]]
`,
    solutionCode: String.raw`import numpy as np

X = np.array([[1, 2, 3, 4],
              [4, 5, 6, 2],
              [7, 8, 9, 1],
              [2, 5, 1, 5]])

# a. Lấy 2 dòng đầu (0, 1) và 2 cột giữa (1, 2)
cau_a = X[:2, 1:3]
print("a.\n", cau_a)

# b. Lấy 3 dòng đầu (0, 1, 2) và cột 0, cột 2 (bước nhảy cột = 2 hoặc fancy indexing)
cau_b = X[:3, [0, 2]]      # hoặc X[:3, 0:3:2]
print("b.\n", cau_b)

# c. Lấy các phần tử trên đường chéo chính [X[0,0], X[1,1], X[2,2], X[3,3]]
cau_c = np.diag(X)         # hoặc X[np.arange(4), np.arange(4)]
print("c.", cau_c)

# d. Lấy 2 dòng đầu (0, 1) và cột đầu (0), cột cuối (3)
cau_d = X[:2, [0, 3]]      # hoặc X[:2, ::3]
print("d.\n", cau_d)

# e. Lấy toàn bộ 4 dòng và 2 cột giữa (1, 2)
cau_e = X[:, 1:3]
print("e.\n", cau_e)`,
    explanation: "Quy tắc truy xuất ma trận 2D trong NumPy là X[dòng, cột] với chỉ số bắt đầu từ 0 và lát cắt start:stop lấy từ start đến stop - 1. Ở câu (b) và (d), các cột không liền nhau (cột 0 và 2, hoặc cột 0 và 3) có thể lấy bằng danh sách chỉ số [0, 2] / [0, 3] hoặc dùng bước nhảy step X[:3, 0:3:2] và X[:2, ::3]. Ở câu (c), [1, 5, 9, 5] chính là đường chéo chính của ma trận X nên dùng np.diag(X) là ngắn gọn nhất."
  },
  {
    id: "ex09",
    chapterId: "ch6-numpy",
    title: "Bài 9: Reshape Vector 2352 phần tử sang Ảnh RGB (28, 28, 3) & Ghép Ma trận",
    prompt: "Trong xử lý ảnh học máy, một bức ảnh màu nhỏ kích thước 28x28 pixel với 3 kênh màu RGB thường được trải phẳng thành vector 1 chiều gồm 2352 phần tử (28 * 28 * 3 = 2352). Hãy: (1) Tạo vector v gồm 2352 phần tử rồi khôi phục thành tensor ảnh img có shape (28, 28, 3); (2) Tách 3 kênh R, G, B (mỗi kênh 28x28) và dùng np.hstack ghép 3 kênh nằm ngang thành ảnh (28, 84), dùng np.dstack ghép ngược lại thành (28, 28, 3).",
    starterCode: String.raw`import numpy as np

v = np.arange(2352)

# TODO 1: Đưa v về tensor ảnh RGB kích thước (28, 28, 3)
# TODO 2: Tách R = img[:, :, 0], G = img[:, :, 1], B = img[:, :, 2]
# TODO 3: Ghép ngang R, G, B bằng hstack và ghép chiều sâu bằng dstack, in các shape để kiểm chứng
`,
    solutionCode: String.raw`import numpy as np

v = np.arange(2352)

# 1. Reshape vector phẳng 2352 phần tử thành ảnh màu (28, 28, 3)
img = v.reshape(28, 28, 3)
print("Shape ảnh RGB:", img.shape)

# 2. Tách 3 kênh màu 2D kích thước (28, 28)
R = img[:, :, 0]
G = img[:, :, 1]
B = img[:, :, 2]
print("Shape mỗi kênh R, G, B:", R.shape)

# 3. Ghép 3 kênh theo chiều dọc, chiều ngang và chiều sâu
ghep_doc = np.vstack((R, G, B))      # (84, 28)
ghep_ngang = np.hstack((R, G, B))    # (28, 84)
ghep_sau = np.dstack((R, G, B))      # (28, 28, 3)

print("vstack shape:", ghep_doc.shape)
print("hstack shape:", ghep_ngang.shape)
print("dstack shape:", ghep_sau.shape)
print("Khôi phục khớp ảnh gốc:", np.array_equal(img, ghep_sau))`,
    explanation: "Một bức ảnh RGB có 3 chiều (Height=28, Width=28, Channels=3) gồm tổng cộng 28 * 28 * 3 = 2352 giá trị. Khi tách từng kênh R, G, B có shape (28, 28): vstack nối thêm hàng -> (84, 28); hstack nối thêm cột -> (28, 84); còn dstack xếp chồng theo trục chiều sâu thứ 3 (axis=2) khôi phục chính xác tensor (28, 28, 3)."
  },
  {
    id: "ex10",
    chapterId: "ch6-numpy",
    title: "Bài 10: Phân tích Ma trận Phân phối Xác suất N x C với axis & argmax",
    prompt: "Giả sử mô hình AI phân loại N = 4 bức ảnh vào C = 3 lớp (0: Mèo, 1: Chó, 2: Chim), xuất ra ma trận điểm số thô logits kích thước (4, 3). Hãy: (1) Chuẩn hóa từng hàng thành phân phối xác suất P (mỗi hàng có tổng bằng 1.0) bằng keepdims=True; (2) Tìm nhãn lớp dự đoán có xác suất cao nhất cho từng mẫu bằng np.argmax(P, axis=1) và giá trị độ tự tin lớn nhất mỗi mẫu.",
    starterCode: String.raw`import numpy as np

scores = np.array([
    [2.0, 5.0, 3.0],
    [6.0, 2.0, 2.0],
    [1.0, 2.0, 7.0],
    [4.0, 4.5, 1.5]
])
labels = np.array(["Mèo", "Chó", "Chim"])

# TODO 1: Chia mỗi hàng cho tổng hàng (dùng np.sum(..., axis=1, keepdims=True)) để tạo ma trận xác suất P
# TODO 2: Dùng np.argmax(P, axis=1) để tìm chỉ số lớp dự đoán và ánh xạ sang tên lớp
`,
    solutionCode: String.raw`import numpy as np

scores = np.array([
    [2.0, 5.0, 3.0],
    [6.0, 2.0, 2.0],
    [1.0, 2.0, 7.0],
    [4.0, 4.5, 1.5]
])
labels = np.array(["Mèo", "Chó", "Chim"])

# 1. Tính tổng từng mẫu theo hàng (axis=1) và giữ chiều (4, 1) để chia broadcasting
row_sums = np.sum(scores, axis=1, keepdims=True)
P = scores / row_sums

print("Ma trận phân phối xác suất P:\n", P)
print("Kiểm tra tổng mỗi hàng:", np.sum(P, axis=1))

# 2. Tìm lớp có xác suất cao nhất của từng mẫu (dọc theo cột trong mỗi hàng -> axis=1)
pred_indices = np.argmax(P, axis=1)
pred_confidences = np.max(P, axis=1)
pred_names = labels[pred_indices]

for i in range(len(scores)):
    print(f"Mẫu {i}: Dự đoán = {pred_names[i]} (class {pred_indices[i]}) | Độ tự tin = {pred_confidences[i]:.2%}")`,
    explanation: "Với ma trận N mẫu x C lớp: muốn tính thống kê cho TỪNG MẪU (gom qua C lớp trên cùng một hàng), ta luôn dùng axis=1. Nhờ keepdims=True, tổng hàng có kích thước (4, 1) thay vì (4,), giúp phép chia scores / row_sums tự động broadcast chuẩn xác cho từng cột mà không bị lỗi lệch chiều ValueError."
  },
  {
    id: "ex11",
    chapterId: "ch7-matplotlib",
    title: "Bài 11: Biểu đồ Đường lợi nhuận & Cột ghép doanh số (company_sales_data)",
    prompt: "Từ bộ dữ liệu doanh số 12 tháng (company_sales_data.csv trong slide bài tập Matplotlib), hãy vẽ: (1) Đồ thị đường tổng lợi nhuận theo tháng với kiểu đường nét đứt '--', màu đỏ 'r', điểm đánh dấu hình tròn 'o' nền đen, độ dày linewidth=3; (2) Biểu đồ cột ghép (grouped bar chart) so sánh doanh số Kem dưỡng da (facecream) và Sữa rửa mặt (facewash) trong 12 tháng kèm chú giải legend và lưới.",
    starterCode: String.raw`import numpy as np
import matplotlib.pyplot as plt

months = np.arange(1, 13)
total_profit = [211000, 183300, 224700, 222700, 209600, 201400,
                295500, 361400, 234000, 266700, 412800, 300200]
facecream = [2500, 2630, 2140, 3400, 3600, 2760, 2980, 3700, 3540, 1990, 2340, 2900]
facewash  = [1500, 1200, 1340, 1130, 1740, 1555, 1120, 1400, 1780, 1890, 2100, 1760]

# TODO: Tạo 2 đồ thị (hoặc subplots 1x2): (1) Đường lợi nhuận fmt 'ro--', linewidth=3; (2) Cột ghép dịch x ± width/2
`,
    solutionCode: String.raw`import numpy as np
import matplotlib.pyplot as plt

months = np.arange(1, 13)
total_profit = [211000, 183300, 224700, 222700, 209600, 201400,
                295500, 361400, 234000, 266700, 412800, 300200]
facecream = [2500, 2630, 2140, 3400, 3600, 2760, 2980, 3700, 3540, 1990, 2340, 2900]
facewash  = [1500, 1200, 1340, 1130, 1740, 1555, 1120, 1400, 1780, 1890, 2100, 1760]

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(13, 5))

# 1. Biểu đồ đường lợi nhuận theo chuẩn yêu cầu slide bài tập
ax1.plot(
    months, total_profit,
    color='r', linestyle='--', marker='o',
    markerfacecolor='k', linewidth=3, label='Tổng lợi nhuận'
)
ax1.set_title('Tổng lợi nhuận công ty theo tháng')
ax1.set_xlabel('Tháng')
ax1.set_ylabel('Lợi nhuận (USD)')
ax1.set_xticks(months)
ax1.legend(loc='lower right')
ax1.grid(True, linestyle=':', alpha=0.6)

# 2. Biểu đồ cột ghép Face Cream vs Face Wash
w = 0.35
ax2.bar(months - w / 2, facecream, width=w, color='b', label='Kem dưỡng (Face Cream)')
ax2.bar(months + w / 2, facewash,  width=w, color='c', label='Sữa rửa mặt (Face Wash)')
ax2.set_title('So sánh doanh số Kem dưỡng & Sữa rửa mặt')
ax2.set_xlabel('Tháng')
ax2.set_ylabel('Số đơn vị bán ra')
ax2.set_xticks(months)
ax2.legend(loc='upper left')
ax2.grid(True, axis='y', linestyle='--', alpha=0.5)

plt.tight_layout()
plt.show()`,
    explanation: "Trong bài tập company_sales_data.csv trên slide: để điểm đánh dấu tròn có tâm màu đen trên đường nét đứt màu đỏ, ta kết hợp color='r', linestyle='--', marker='o', markerfacecolor='k', linewidth=3. Khi vẽ cột ghép (grouped bar), nếu gọi ax.bar(months, ...) hai lần liên tiếp ở cùng tọa độ X thì cột sau sẽ đè che mất cột trước; do đó phải tịnh tiến hai nhóm cột sang months - w/2 và months + w/2."
  },
  {
    id: "ex12",
    chapterId: "ch7-matplotlib",
    title: "Bài 12: Biểu đồ Tròn tỷ trọng năm (autopct) & Bố cục subplot(2, 3, (3, 6))",
    prompt: "Thiết kế cửa sổ đa đồ thị theo lưới 2 hàng x 3 cột: các ô 1, 2, 4, 5 vẽ đường xu hướng 4 quý, còn ô gộp bên phải plt.subplot(2, 3, (3, 6)) vẽ biểu đồ tròn (plt.pie) thể hiện tỷ trọng tổng sản lượng bán cả năm của 5 dòng sản phẩm (tuân thủ nguyên tắc < 6 thành phần, không dùng 3D, hiển thị phần trăm autopct='%1.1f%%').",
    starterCode: String.raw`import matplotlib.pyplot as plt

products = ['FaceCream', 'FaceWash', 'ToothPaste', 'BathingSoap', 'Shampoo']
yearly_units = [34480, 18515, 69910, 114010, 25410]

plt.figure(figsize=(12, 6))
# TODO 1: Vẽ nhanh 4 ô nhỏ ở vị trí 1, 2, 4, 5 trên lưới (2, 3)
# TODO 2: Khởi tạo plt.subplot(2, 3, (3, 6)) và vẽ plt.pie(..., autopct='%1.1f%%')
`,
    solutionCode: String.raw`import numpy as np
import matplotlib.pyplot as plt

products = ['FaceCream', 'FaceWash', 'ToothPaste', 'BathingSoap', 'Shampoo']
yearly_units = [34480, 18515, 69910, 114010, 25410]

plt.figure(figsize=(13, 6))

# 1. Bốn ô nhỏ bên trái (vị trí 1, 2 ở hàng trên và 4, 5 ở hàng dưới)
quarters = [('Quý 1', 1), ('Quý 2', 2), ('Quý 3', 4), ('Quý 4', 5)]
x = np.array([1, 2, 3])
for idx, (title, pos) in enumerate(quarters):
    plt.subplot(2, 3, pos)
    plt.plot(x, (idx + 1) * x ** 2, 'bo-')
    plt.title(title)
    plt.grid(True, linestyle=':')

# 2. Ô gộp chiếm trọn cột thứ 3 trải dài từ ô số 3 xuống ô số 6
plt.subplot(2, 3, (3, 6))
explode = (0, 0, 0, 0.06, 0)  # Tách nhẹ nhóm lớn nhất BathingSoap để nhấn mạnh
plt.pie(
    yearly_units,
    labels=products,
    autopct='%1.1f%%',
    startangle=140,
    explode=explode
)
plt.title('Tỷ trọng doanh số 5 sản phẩm cả năm')

plt.tight_layout()
plt.show()`,
    explanation: "Lưới 2x3 đánh số hàng 1 là [1, 2, 3] và hàng 2 là [4, 5, 6]. Vì vậy truyền tuple (3, 6) vào plt.subplot(2, 3, (3, 6)) giúp biểu đồ tròn có không gian hiển thị rộng gấp đôi theo chiều dọc ở cột phải. Tham số autopct='%1.1f%%' tự động quy đổi tổng mảng sang tỷ lệ 100% và in kèm ký hiệu % với 1 chữ số thập phân (dùng %% để thoát dấu %)."
  },
  {
    id: "ex13",
    chapterId: "ch7-matplotlib",
    title: "Bài 13: Đồ thị hàm bậc 5 & Đồ thị hoa tọa độ cực (Bài tập 1 & 2 - Slide 23, 24)",
    prompt: "Thực hiện đúng 2 bài tập đồ thị 2D trong Slide Bài tập Matplotlib:\n1) Bài 1 (Slide 23): Vẽ hàm bậc 5 y = 3x^5 + 20x^4 - 10x^3 - 240x^2 - 250x + 200 với đường màu đỏ nét gạch-chấm ('r-.'), title 'Fifth Degree Polynomial', nhãn trục x, y và giới hạn trục [-6, 4, -1200, 400].\n2) Bài 2 (Slide 24): Vẽ trên cùng hệ trục (tỉ lệ Ox, Oy bằng nhau, có grid & legend): nhánh trái y = 1.5*sin(x) với x thuộc [-3*pi, 0] (đỏ chấm ':'), bông hoa cực r = 2 + cos(10*theta) + 2*sin(5*theta) (xanh lá liền '-'), và nhánh phải y = 1.5*sin(x) với x thuộc [0, 3*pi] (xanh dương chấm ':').",
    starterCode: String.raw`import numpy as np
import matplotlib.pyplot as plt

# --- BÀI 1 (Slide 23): Đa thức bậc 5 ---
x = np.linspace(-6, 4, 500)
# TODO: Tính y = 3*x**5 + 20*x**4 - 10*x**3 - 240*x**2 - 250*x + 200
# TODO: Vẽ kiểu 'r-.', đặt title 'Fifth Degree Polynomial', xlabel 'x', ylabel 'y', axis([-6, 4, -1200, 400])

# --- BÀI 2 (Slide 24): Hoa tọa độ cực & 2 nhánh hàm sin ---
# TODO: Vẽ x1 in [-3*pi, 0], đường cực r = 2 + cos(10*theta) + 2*sin(5*theta), x2 in [0, 3*pi] với axis('equal')
`,
    solutionCode: String.raw`import numpy as np
import matplotlib.pyplot as plt

# ==========================================
# BÀI 1 (Slide 23): Đồ thị hàm bậc 5
# ==========================================
plt.figure(figsize=(7, 5))
x = np.linspace(-6, 4, 500)
y = 3 * x**5 + 20 * x**4 - 10 * x**3 - 240 * x**2 - 250 * x + 200

plt.plot(x, y, 'r-.', linewidth=3)
plt.title('Fifth Degree Polynomial')
plt.xlabel('x')
plt.ylabel('y')
plt.axis([-6, 4, -1200, 400])
plt.show()

# ==========================================
# BÀI 2 (Slide 24): Hoa cực + 2 nhánh sin(x)
# ==========================================
plt.figure(figsize=(8, 6))

x1 = np.linspace(-3 * np.pi, 0, 300)
plt.plot(x1, 1.5 * np.sin(x1), 'r:', linewidth=3, label='y = 1.5sin(x) with x in [-3pi; 0]')

theta = np.linspace(0, 2 * np.pi, 1000)
r = 2 + np.cos(10 * theta) + 2 * np.sin(5 * theta)
xf = r * np.cos(theta)
yf = r * np.sin(theta)
plt.plot(xf, yf, 'g-', linewidth=2, label='r = 2 + cos(10*theta) + 2sin(5*theta)')

x2 = np.linspace(0, 3 * np.pi, 300)
plt.plot(x2, 1.5 * np.sin(x2), 'b:', linewidth=3, label='y = 1.5sin(x) with x in [0; 3pi]')

plt.axis('equal')
plt.xlim(-10.5, 10.5)
plt.ylim(-6.5, 6.5)
plt.grid(True)
plt.legend(loc='upper right')
plt.show()`,
    explanation: "Ở Bài 1, đường màu đỏ xen kẽ gạch và chấm tương ứng mã định dạng 'r-.' (red + dash-dot), kết hợp plt.axis([xmin, xmax, ymin, ymax]) để khóa khung nhìn [-6, 4] x [-1200, 400] khớp y hệt hình mẫu. Ở Bài 2, để vẽ phương trình tọa độ cực r(theta) chung với đồ thị Đề-các y = 1.5*sin(x), ta đổi sang tọa độ Đề-các qua công thức x = r*cos(theta), y = r*sin(theta) và bắt buộc gọi plt.axis('equal') để tỉ lệ đơn vị trên Ox, Oy bằng nhau giúp bông hoa không bị méo."
  },
  {
    id: "ex14",
    chapterId: "ch7-matplotlib",
    title: "Bài 14: Vẽ mặt 3D Hyperboloid -0.3x^2 - 0.3y^2 + z^2 = 1 (Bài tập 5 - Slide 25)",
    prompt: "Thực hiện đúng Bài tập 5 (Slide 25 - Bài tập Matplotlib): Vẽ mặt 3D Hyperboloid có phương trình -0.3x^2 - 0.3y^2 + z^2 = 1.\nLưu ý đúng theo yêu cầu của giảng viên:\n- Biến đổi phương trình hàm số để tính z theo x, y (gồm nhánh trên +z và nhánh dưới -z).\n- Sử dụng colormap 'jet'.\n- Trong các hàm ax.plot_surface() truyền thêm tham số vmin=-5, vmax=5 để đồng bộ dải màu như hình và hiển thị thanh màu colorbar.",
    starterCode: String.raw`import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-4.5, 4.5, 80)
y = np.linspace(-4.5, 4.5, 80)
X, Y = np.meshgrid(x, y)

# TODO 1: Biến đổi -0.3*X**2 - 0.3*Y**2 + Z**2 = 1 => Z_tren và Z_duoi
# TODO 2: Tạo trục 3D và gọi ax.plot_surface cho cả 2 nhánh với cmap='jet', vmin=-5, vmax=5
# TODO 3: Đặt tiêu đề 'Hyperboloid', nhãn x, y, f(x,y) và thêm colorbar
`,
    solutionCode: String.raw`import numpy as np
import matplotlib.pyplot as plt

# 1. Tạo lưới tọa độ (X, Y) và giải Z từ phương trình: z^2 = 1 + 0.3x^2 + 0.3y^2
x = np.linspace(-4.5, 4.5, 80)
y = np.linspace(-4.5, 4.5, 80)
X, Y = np.meshgrid(x, y)

Z_upper = np.sqrt(1 + 0.3 * X**2 + 0.3 * Y**2)
Z_lower = -Z_upper

# 2. Khởi tạo trục 3D và vẽ cả 2 mặt cong với cmap='jet', vmin=-5, vmax=5
fig = plt.figure(figsize=(8, 6))
ax = plt.axes(projection='3d')

surf_top = ax.plot_surface(
    X, Y, Z_upper,
    cmap='jet', vmin=-5, vmax=5, edgecolor='none'
)
surf_bot = ax.plot_surface(
    X, Y, Z_lower,
    cmap='jet', vmin=-5, vmax=5, edgecolor='none'
)

ax.set_title('Hyperboloid')
ax.set_xlabel('x')
ax.set_ylabel('y')
ax.set_zlabel('f(x,y)')
ax.set_zlim(-4.5, 4.5)

fig.colorbar(surf_top, ax=ax, shrink=0.75, pad=0.1)
plt.tight_layout()
plt.show()`,
    explanation: "Từ phương trình -0.3x^2 - 0.3y^2 + z^2 = 1, chuyển vế ta được z^2 = 1 + 0.3x^2 + 0.3y^2, suy ra hai nhánh đối xứng qua mặt phẳng Oxy là Z_upper = +sqrt(1 + 0.3X^2 + 0.3Y^2) và Z_lower = -sqrt(1 + 0.3X^2 + 0.3Y^2) (Hyperboloid hai tầng). Nếu không truyền vmin=-5, vmax=5 vào cả hai lệnh ax.plot_surface(), Matplotlib sẽ tự co giãn dải màu 'jet' riêng cho từng tầng khiến cả tầng trên lẫn tầng dưới đều có đủ màu từ xanh đến đỏ. Cố định vmin=-5, vmax=5 giúp tầng dương mang màu cam-đỏ và tầng âm mang màu xanh lam đúng chuẩn hình Slide 25!"
  }
];
