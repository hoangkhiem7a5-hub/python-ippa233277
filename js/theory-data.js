// Đầy đủ 100% kiến thức Lý thuyết từ bộ slide:
// "Nhập môn lập trình Python (IPPA233277) - GV. Trần Quang Khải - ĐH Sư phạm Kỹ thuật TP.HCM (HCMUTE)"

window.THEORY_MODULES = [
  // =========================================================================
  // CHƯƠNG 1: CẤU TRÚC RẼ NHÁNH, ĐIỀU KIỆN & EXCEPTION
  // =========================================================================
  {
    id: "ch1-branching",
    number: 1,
    title: "Cấu trúc rẽ nhánh, Điều kiện & Exception",
    subtitle: "Biểu thức Boolean, cấu trúc if-elif-else, sai số float với module decimal và bẫy lỗi try-except-else-finally",
    badge: "Slide Rẽ nhánh (20 trang)",
    keyPoints: [
      "Biểu thức Boolean (predicate) chỉ trả về True hoặc False qua 6 toán tử so sánh: ==, <, <=, >, >=, !=",
      "Python phân tách khối lệnh (block) bằng dấu hai chấm (:) và thụt lề chuẩn 4 khoảng trắng (4 spaces), tuyệt đối không trộn Tab và Space",
      "Lệnh pass dùng giữ chỗ cho khối lệnh rỗng để tránh lỗi cú pháp IndentationError / SyntaxError",
      "Kiểu float chỉ chính xác tối đa ~15 chữ số thập phân ((1.1 + 2.2) == 3.3 là False); dùng decimal.Decimal('chuỗi_số') để tính chính xác tuyệt đối",
      "Toán tử điều kiện rút gọn (ternary): expression_1 if condition else expression_2",
      "Trong try-except-else-finally: nhánh else chỉ chạy khi KHÔNG có lỗi, nhánh finally LUÔN LUÔN chạy, raise dùng chủ động ném ngoại lệ"
    ],
    sections: [
      {
        heading: "1. Biểu thức Boolean (Predicate) & Toán tử so sánh",
        content: "<p>Trong Python, <strong>biểu thức Boolean</strong> (còn gọi là vị từ - <em>predicate</em>) là biểu thức logic chỉ nhận một trong hai giá trị chân lý: <code>True</code> (Đúng) hoặc <code>False</code> (Sai) — lưu ý viết hoa chữ cái đầu.</p><ul><li>Dùng để kiểm tra điều kiện trong các cấu trúc rẽ nhánh (<code>if</code>, <code>elif</code>) và vòng lặp (<code>while</code>).</li><li>Có thể kết hợp nhiều điều kiện bằng các toán tử logic: <code>and</code>, <code>or</code>, <code>not</code>.</li><li>Ngoài ra trong ngữ cảnh Boolean, các giá trị rỗng/không như <code>0</code>, <code>0.0</code>, <code>''</code>, <code>[]</code>, <code>()</code>, <code>{}</code>, <code>set()</code>, <code>None</code> được đánh giá là <code>False</code>; các giá trị khác là <code>True</code>.</li></ul>",
        table: {
          headers: ["Toán tử", "Ý nghĩa so sánh", "Ví dụ (a = 5, b = 8)", "Kết quả"],
          rows: [
            ["==", "So sánh bằng nhau", "a == b", "False"],
            ["<", "Nhỏ hơn", "a < b", "True"],
            ["<=", "Nhỏ hơn hoặc bằng", "a <= 5", "True"],
            [">", "Lớn hơn", "a > b", "False"],
            [">=", "Lớn hơn hoặc bằng", "b >= 8", "True"],
            ["!=", "So sánh khác nhau", "a != b", "True"]
          ]
        },
        code: String.raw`a, b = 5, 8
print(a == b)          # False
print(a != b)          # True
print(1 < a <= 5)      # True (Python hỗ trợ so sánh chuỗi liên tiếp)`.trim(),
        output: String.raw`False
True
True`.trim(),
        note: "Tránh nhầm lẫn giữa phép gán (=) và phép so sánh bằng (==). Viết if a = 5: trong Python sẽ lập tức gây lỗi SyntaxError."
      },
      {
        heading: "2. Cấu trúc if, if-else, if-elif-else & Quy tắc căn lề Block",
        content: "<p>Python cung cấp các dạng cấu trúc điều khiển rẽ nhánh từ đơn giản đến đa nhánh và lồng nhau:</p><ul><li><strong>Dạng thiếu (<code>if</code>):</strong> Chỉ thực hiện khối lệnh khi điều kiện là <code>True</code>.</li><li><strong>Dạng đủ (<code>if - else</code>):</strong> Chọn 1 trong 2 nhánh tùy điều kiện đúng hay sai.</li><li><strong>Đa nhánh (<code>if - elif - else</code>):</strong> Kiểm tra tuần tự từ trên xuống, nhánh nào thỏa điều kiện đầu tiên sẽ được thực thi và thoát khỏi toàn bộ cụm <code>if-elif-else</code>. Có thể lồng <code>if</code> bên trong <code>if</code> khác.</li></ul><p><strong>Quy tắc căn lề khối lệnh (Block Indentation) bắt buộc trong Python:</strong></p><ul><li>Dòng tiêu đề của <code>if</code>, <code>elif</code>, <code>else</code> bắt buộc kết thúc bằng dấu hai chấm <code>:</code>.</li><li>Python không dùng cặp ngoặc nhọn <code>{ }</code> mà dùng <strong>thụt lề đầu dòng</strong> (chuẩn PEP 8 là <strong>4 spaces</strong> cho mỗi cấp block).</li><li>Các câu lệnh nằm cùng một mức thụt lề liên tiếp thuộc về cùng một block.</li><li><strong>Không được trộn lẫn phím Tab và Space</strong> trong cùng một khối mã (sẽ gây lỗi <code>TabError</code>).</li><li>Có thể viết nhiều lệnh trên cùng 1 dòng ngăn cách bởi dấu chấm phẩy <code>;</code> (ví dụ: <code>if a > 0: x = 1; print(x)</code>), nhưng <strong>không khuyến khích</strong> vì làm giảm tính dễ đọc của mã nguồn.</li></ul>",
        code: String.raw`dtb = 8.2

if dtb >= 9.0:
    xep_loai = "Giỏi"
elif dtb >= 7.0:
    xep_loai = "Khá"
elif dtb >= 5.0:
    xep_loai = "Trung bình"
else:
    xep_loai = "Chưa đạt"

print("Điểm TB:", dtb, "-> Xếp loại:", xep_loai)`.trim(),
        output: String.raw`Điểm TB: 8.2 -> Xếp loại: Khá`.trim(),
        note: "Trong chuỗi if - elif - else, thứ tự điều kiện rất quan trọng! Nếu đặt elif dtb >= 5.0 lên trước elif dtb >= 7.0 thì điểm 8.2 sẽ rơi ngay vào nhánh 'Trung bình' và dừng kiểm tra."
      },
      {
        heading: "3. Câu lệnh giữ chỗ pass",
        content: "<p>Trong Python, một khối lệnh sau dấu <code>:</code> không bao giờ được phép bỏ trống hoàn toàn. Khi thiết kế khung chương trình mà chưa kịp viết nội dung xử lý, ta dùng từ khóa <code>pass</code>.</p><ul><li><code>pass</code> là lệnh rỗng (null operation) — trình thông dịch đọc qua mà không làm gì cả.</li><li>Giúp chương trình chạy hợp lệ mà không phát sinh lỗi <code>IndentationError: expected an indented block</code>.</li></ul>",
        code: String.raw`a = 0
if a == 0:
    pass  # Dành chỗ lập trình sau, tránh lỗi bỏ trống block
else:
    print("Khác 0")
print("Chương trình vẫn chạy bình thường!")`.trim(),
        output: String.raw`Chương trình vẫn chạy bình thường!`.trim()
      },
      {
        heading: "4. So sánh số thực (float) & Module decimal",
        content: "<p>Máy tính lưu trữ số thực (<code>float</code> - chuẩn IEEE 754) dưới dạng nhị phân dấu chấm động với số bit hữu hạn, nên kiểu <code>float</code> mặc định chỉ có độ chính xác tối đa khoảng <strong>15 chữ số thập phân</strong>:</p><ul><li>Nhiều phân số thập phân hữu hạn lại trở thành dãy nhị phân vô hạn tuần hoàn (ví dụ: <code>0.1</code> ở hệ 10 chuyển sang hệ nhị phân là <code>0.0001100110011...</code> vô tận).</li><li>Hệ quả kinh điển: <code>1.1 + 2.2</code> cho ra <code>3.3000000000000003</code>, khiến phép so sánh trực tiếp <code>(1.1 + 2.2) == 3.3</code> trả về <strong><code>False</code></strong>!</li></ul><p><strong>Cách khắc phục với module <code>decimal</code>:</strong></p><ul><li>Sử dụng lớp <code>decimal.Decimal</code> và <strong>truyền đối số dưới dạng chuỗi ký tự</strong> như <code>Decimal('0.05')</code> để giữ độ chính xác thập phân tuyệt đối.</li><li>Phân biệt rõ: <code>Decimal(0.05)</code> (truyền thẳng <code>float</code>) <em>vẫn mang nguyên sai số nhị phân</em> của số <code>float</code> ban đầu; còn <code>Decimal('0.05')</code> (truyền <code>str</code>) mới chính xác bằng <code>0.05</code>.</li><li>Điều chỉnh tổng số chữ số có nghĩa (significant digits) toàn cục qua <code>decimal.getcontext().prec = N</code>.</li></ul>",
        code: String.raw`import decimal
from decimal import Decimal

print("Float:", 1.1 + 2.2)
print("So sánh float:", (1.1 + 2.2) == 3.3)

# Phân biệt truyền float vs truyền chuỗi vào Decimal
print("Decimal(0.05)  =", Decimal(0.05))
print("Decimal('0.05')=", Decimal('0.05'))

# Tính toán chính xác với chuỗi Decimal
s = Decimal('1.1') + Decimal('2.2')
print("Decimal('1.1') + Decimal('2.2') =", s, "| Bằng 3.3?", s == Decimal('3.3'))

# Kiểm soát độ chính xác chữ số có nghĩa (prec)
decimal.getcontext().prec = 10
print("1 / 13 (prec=10) =", Decimal(1) / Decimal(13))`.trim(),
        output: String.raw`Float: 3.3000000000000003
So sánh float: False
Decimal(0.05)  = 0.05000000000000000277555756156289135105907917022705078125
Decimal('0.05')= 0.05
Decimal('1.1') + Decimal('2.2') = 3.3 | Bằng 3.3? True
1 / 13 (prec=10) = 0.07692307692`.trim(),
        note: "Bẫy trắc nghiệm thường gặp: hỏi kết quả của (1.1 + 2.2 == 3.3) -> Đáp án luôn là False! Và khi dùng Decimal, nhớ chọn phương án có dấu nháy chuỗi Decimal('1.1')."
      },
      {
        heading: "5. Sử dụng if-else như phép gán (Biểu thức điều kiện rút gọn)",
        content: "<p>Python hỗ trợ toán tử điều kiện 3 ngôi (<em>conditional expression</em>) giúp gán nhanh giá trị trên một dòng duy nhất:</p><p><code>biến = expression_1 if condition else expression_2</code></p><ul><li>Nếu <code>condition</code> là <code>True</code>, biểu thức trả về <code>expression_1</code>.</li><li>Ngược lại nếu <code>condition</code> là <code>False</code>, biểu thức trả về <code>expression_2</code>.</li></ul>",
        code: String.raw`a, b = 10, 20
c = 3 if a != b else 2
max_val = a if a > b else b
print("c =", c, "| max_val =", max_val)`.trim(),
        output: String.raw`c = 3 | max_val = 20`.trim()
      },
      {
        heading: "6. Xử lý ngoại lệ (Exception Handling): try - except - else - finally & raise",
        content: "<p>Khi gặp lỗi lúc thực thi (<em>runtime error</em> như chia cho 0, sai kiểu dữ liệu, không tìm thấy file...), chương trình sẽ dừng đột ngột nếu không bắt ngoại lệ. Cấu trúc đầy đủ trong Python gồm:</p><ul><li><code>try:</code> Bao bọc đoạn code có nguy cơ phát sinh lỗi.</li><li><code>except &lt;TênLỗi&gt;:</code> Bắt và xử lý từng loại lỗi cụ thể (như <code>ZeroDivisionError</code>, <code>TypeError</code>, <code>ValueError</code>...). Nhánh <code>except:</code> không nêu tên lỗi dùng để bắt mọi lỗi còn lại (nên đặt ở cuối cùng).</li><li><code>else:</code> <strong>Chỉ thực thi khi khối <code>try</code> chạy thành công hoàn toàn</strong> (KHÔNG có bất kỳ exception nào xảy ra).</li><li><code>finally:</code> <strong>LUÔN LUÔN được thực thi</strong> dù có xảy ra ngoại lệ hay không (thậm chí ngay cả khi có <code>return</code>). Rất hữu ích để giải phóng tài nguyên như đóng file (<code>file.close()</code>) hoặc đóng kết nối cơ sở dữ liệu.</li><li><code>raise Exception(\"thông báo\")</code>: Dùng để <strong>chủ động ném ra một ngoại lệ</strong> khi dữ liệu vi phạm quy tắc nghiệp vụ do lập trình viên đặt ra.</li></ul>",
        code: String.raw`def chia_an_toan(x, y):
    try:
        ket_qua = x / y
    except ZeroDivisionError:
        print("Lỗi: Không thể chia cho 0!")
    except TypeError:
        print("Lỗi: Kiểu dữ liệu toán hạng không hợp lệ!")
    except:
        print("Lỗi không xác định khác!")
    else:
        print("Chia thành công, kết quả =", ket_qua)
    finally:
        print("-> Đã chạy khối finally (dọn dẹp tài nguyên).")

chia_an_toan(10, 2)
chia_an_toan(10, 0)

# Chủ động ném ngoại lệ bằng raise
tuoi = -5
if tuoi < 0:
    # raise Exception("Tuổi không được là số âm!")
    print("Minh họa: sẽ kích hoạt raise Exception('Tuổi không được là số âm!')")`.trim(),
        output: String.raw`Chia thành công, kết quả = 5.0
-> Đã chạy khối finally (dọn dẹp tài nguyên).
Lỗi: Không thể chia cho 0!
-> Đã chạy khối finally (dọn dẹp tài nguyên).
Minh họa: sẽ kích hoạt raise Exception('Tuổi không được là số âm!')`.trim(),
        note: "Nhớ kỹ sự khác biệt: nhánh else trong try-except chỉ chạy khi KHÔNG CÓ LỖI, còn nhánh finally LUÔN CHẠY trong mọi trường hợp."
      }
    ]
  },

  // =========================================================================
  // CHƯƠNG 2: KIỂU DỮ LIỆU DANH SÁCH (LIST)
  // =========================================================================
  {
    id: "ch2-list",
    number: 2,
    title: "Kiểu dữ liệu Danh sách (List)",
    subtitle: "So sánh 4 kiểu Collection, Indexing & Slicing, cơ chế tham chiếu bộ nhớ, các phương thức thao tác và Ma trận 2D",
    badge: "Slide List (25 trang)",
    keyPoints: [
      "List có thứ tự (ordered), thay đổi được (mutable) và cho phép các phần tử trùng lặp giá trị",
      "Slicing lst[start:end:step] lấy từ chỉ số start đến end - 1; index âm đếm ngược từ cuối (-1 là phần tử cuối)",
      "Gán b = a trên List là gán THAM CHIẾU vùng nhớ (sửa b làm a thay đổi theo); muốn tạo bản sao độc lập phải dùng a.copy() hoặc list(a)",
      "Phân biệt thêm phần tử: append(x) thêm 1 đối tượng vào cuối (kể cả list con lồng nhau), extend(iterable) nối rời từng phần tử, insert(pos, x) chèn tại vị trí pos",
      "Phân biệt xóa: remove(val) xóa giá trị khớp đầu tiên (lỗi ValueError), pop(idx) xóa theo vị trí (lỗi IndexError), clear() làm rỗng, del xóa theo chỉ số hoặc xóa hẳn biến",
      "sort() phân biệt chữ HOA đứng trước chữ thường theo ASCII; truyền key=str.lower để sắp xếp không phân biệt hoa thường"
    ],
    sections: [
      {
        heading: "1. Tổng quan 4 loại Collection trong Python",
        content: "<p>Python có 4 kiểu dữ liệu tập hợp (<em>Collection data types</em>) tích hợp sẵn. Hiểu rõ 3 tiêu chí <strong>Tính thứ tự</strong>, <strong>Khả năng thay đổi</strong> và <strong>Cho phép trùng lặp</strong> là chìa khóa cho rất nhiều câu hỏi thi:</p>",
        table: {
          headers: ["Kiểu dữ liệu", "Cú pháp", "Có thứ tự (Ordered)", "Thay đổi được (Mutable)", "Cho phép trùng lặp"],
          rows: [
            ["List", "[1, 2, 2]", "Có (đánh chỉ mục từ 0)", "Có (thêm, sửa, xóa tự do)", "Có"],
            ["Tuple", "(1, 2, 2)", "Có (đánh chỉ mục từ 0)", "Không (Immutable / Unchangeable)", "Có"],
            ["Set", "{1, 2, 3} / set()", "Không thứ tự, không chỉ mục", "Phần tử không sửa được, nhưng thêm/xóa được", "Không trùng lặp"],
            ["Dictionary", "{'a': 1, 'b': 2}", "Có thứ tự (từ Python 3.7+)", "Có (sửa value, thêm/xóa cặp key:value)", "Không trùng lặp Key"]
          ]
        },
        note: "Từ Python 3.7 trở đi, Dictionary chính thức bảo toàn thứ tự chèn các khóa (ở Python 3.6 trở về trước được coi là không thứ tự)."
      },
      {
        heading: "2. Khai báo List, Nhân bản & Kiểm tra tồn tại",
        content: "<p><code>List</code> được đặt trong cặp ngoặc vuông <code>[ ]</code>, các phần tử phân cách bởi dấu phẩy và có thể chứa nhiều kiểu dữ liệu khác nhau trong cùng một danh sách.</p><ul><li>Khai báo rỗng: <code>lst = []</code> hoặc <code>lst = list()</code>.</li><li>Nhân bản nhanh danh sách bằng toán tử <code>*</code>: <code>lst = [0.5] * 10</code> tạo list gồm 10 phần tử <code>0.5</code>.</li><li>Lấy số lượng phần tử: <code>len(lst)</code>.</li><li>Kiểm tra sự tồn tại của giá trị trong list: <code>if value in lst:</code> (hoặc <code>not in</code>).</li></ul>",
        code: String.raw`lst_empty = []
lst = [2, 5, -1, 5, 8]
zeros = [0.5] * 4

print("lst =", lst, "| Độ dài len =", len(lst))
print("zeros =", zeros)
print("5 có trong lst?", 5 in lst)`.trim(),
        output: String.raw`lst = [2, 5, -1, 5, 8] | Độ dài len = 5
zeros = [0.5, 0.5, 0.5, 0.5]
5 có trong lst? True`.trim()
      },
      {
        heading: "3. Truy xuất phần tử (Indexing) & Cắt lát (Slicing)",
        content: "<p>Mỗi phần tử trong List có hai hệ thống chỉ số song song:</p><ul><li><strong>Chỉ số không âm (từ trái sang phải):</strong> Bắt đầu từ <code>0</code> đến <code>len(lst) - 1</code>.</li><li><strong>Chỉ số âm (từ phải sang trái):</strong> Bắt đầu từ <code>-1</code> (phần tử cuối cùng) lùi về <code>-len(lst)</code>.</li><li><strong>Cắt lát (Slicing):</strong> <code>lst[start : end : step]</code> trích xuất danh sách con từ vị trí <code>start</code> đến <strong><code>end - 1</code></strong> (không bao gồm <code>end</code>) với bước nhảy <code>step</code> (mặc định là <code>1</code>).</li></ul>",
        table: {
          headers: ["Cú pháp Slicing (với lst có 7 phần tử)", "Ý nghĩa trích xuất"],
          rows: [
            ["lst[2:5]", "Lấy các phần tử có chỉ số 2, 3, 4 (dừng trước 5)"],
            ["lst[:5]", "Lấy từ đầu danh sách (chỉ số 0) đến chỉ số 4"],
            ["lst[2:]", "Lấy từ chỉ số 2 đến hết danh sách"],
            ["lst[:]", "Sao chép toàn bộ danh sách từ đầu đến cuối"],
            ["lst[-4:]", "Lấy 4 phần tử cuối cùng của danh sách"],
            ["lst[:-1]", "Lấy từ đầu đến sát phần tử cuối (bỏ phần tử cuối cùng)"],
            ["lst[-4:-1]", "Lấy từ vị trí -4 đến vị trí -2 (dừng trước -1)"]
          ]
        },
        code: String.raw`lst = [10, 20, 30, 40, 50, 60, 70]
print("lst[0] =", lst[0], "| lst[-1] =", lst[-1])
print("lst[2:5]   =", lst[2:5])
print("lst[:5]    =", lst[:5])
print("lst[2:]    =", lst[2:])
print("lst[-4:]   =", lst[-4:])
print("lst[:-1]   =", lst[:-1])
print("lst[-4:-1] =", lst[-4:-1])`.trim(),
        output: String.raw`lst[0] = 10 | lst[-1] = 70
lst[2:5]   = [30, 40, 50]
lst[:5]    = [10, 20, 30, 40, 50]
lst[2:]    = [30, 40, 50, 60, 70]
lst[-4:]   = [40, 50, 60, 70]
lst[:-1]   = [10, 20, 30, 40, 50, 60]
lst[-4:-1] = [40, 50, 60]`.trim()
      },
      {
        heading: "4. Tham chiếu vùng nhớ & Gán giá trị qua Slicing",
        content: "<p>Biến List trong Python lưu <strong>địa chỉ tham chiếu</strong> tới vùng nhớ chứa dữ liệu chứ không lưu trực tiếp bản sao giá trị:</p><ul><li>Khi thực hiện phép gán <code>b = a</code>, cả <code>a</code> và <code>b</code> cùng trỏ vào <strong>một vùng nhớ duy nhất</strong>. Thay đổi <code>b[2] = 35</code> sẽ làm <code>a[2]</code> cũng biến thành <code>35</code>!</li><li>Truy xuất hoặc gán tại chỉ số vượt ngoài phạm vi <code>[0, len - 1]</code> (ví dụ list có 4 phần tử nhưng gọi <code>a[4]</code>) sẽ ném lỗi <code>IndexError: list index out of range</code>.</li><li><strong>Gán qua Slicing có thể làm thay đổi độ dài List:</strong> Số phần tử vế phải không nhất thiết phải bằng độ dài lát cắt vế trái.</li></ul>",
        code: String.raw`a = [10, 20, 30, 40]
b = a          # Gán tham chiếu cùng vùng nhớ!
b[2] = 35
print("a sau khi sửa b[2]:", a)

# Gán qua slicing làm thay đổi độ dài list
lst = [1, 2, 3, 4]
lst[1:2] = [6, 8]   # Thay 1 phần tử [2] bằng 2 phần tử [6, 8] -> tăng len
print("Tăng len:", lst, "| len =", len(lst))

lst[1:3] = [7]      # Thay 2 phần tử [6, 8] bằng 1 phần tử [7] -> giảm len
print("Giảm len:", lst, "| len =", len(lst))`.trim(),
        output: String.raw`a sau khi sửa b[2]: [10, 20, 35, 40]
Tăng len: [1, 6, 8, 3, 4] | len = 5
Giảm len: [1, 7, 3, 4] | len = 4`.trim(),
        note: "Slicing không bao giờ báo lỗi IndexError dù chỉ số cắt vượt quá độ dài list (VD lst[2:100] vẫn hợp lệ), nhưng truy xuất đơn lẻ lst[100] sẽ báo IndexError ngay lập tức."
      },
      {
        heading: "5. Duyệt List & List Comprehension",
        content: "<p>Các cách phổ biến để duyệt qua một danh sách:</p><ul><li>Duyệt trực tiếp từng giá trị: <code>for x in lst:</code></li><li>Duyệt qua chỉ số vị trí: <code>for i in range(len(lst)):</code></li><li><strong>Duyệt ngược từ cuối về đầu:</strong> <code>for i in range(len(lst) - 1, -1, -1):</code></li><li>Duyệt bằng vòng lặp <code>while</code> với biến đếm chỉ số <code>i</code>.</li><li><strong>List Comprehension:</strong> Cú pháp ngắn gọn tạo list mới từ một iterable có sẵn: <code>[expression for item in iterable if condition]</code>.</li></ul>",
        code: String.raw`lst = [1, 2, 3, 4, 5, 6]

# Duyệt ngược bằng range(len-1, -1, -1)
nguoc = [lst[i] for i in range(len(lst) - 1, -1, -1)]
print("Duyệt ngược:", nguoc)

# List comprehension: bình phương các số chẵn
binh_phuong_chan = [x ** 2 for x in lst if x % 2 == 0]
print("Bình phương số chẵn:", binh_phuong_chan)`.trim(),
        output: String.raw`Duyệt ngược: [6, 5, 4, 3, 2, 1]
Bình phương số chẵn: [4, 16, 36]`.trim()
      },
      {
        heading: "6. Thêm phần tử: insert(), append(), extend()",
        content: "<ul><li><code>lst.insert(vị_trí, giá_trị)</code>: Chèn <code>giá_trị</code> vào <code>vị_trí</code> chỉ định, các phần tử phía sau dời sang phải. Nếu <code>vị_trí</code> lớn hơn độ dài list, Python tự động chèn vào cuối danh sách mà <strong>không báo lỗi</strong>.</li><li><code>lst.append(giá_trị)</code>: Luôn thêm <code>giá_trị</code> như <strong>một phần tử duy nhất</strong> vào cuối danh sách. Chú ý: nếu gọi <code>lst1.append([5, 6])</code>, cả list <code>[5, 6]</code> sẽ trở thành <strong>một phần tử list con lồng bên trong</strong> <code>lst1</code>!</li><li><code>lst.extend(iterable)</code>: Giải nén và nối nối tiếp <strong>từng phần tử</strong> của một <code>list</code>, <code>tuple</code>, <code>set</code> hoặc <code>dict</code> (nối các key) vào cuối <code>lst</code>.</li></ul>",
        code: String.raw`a = [1, 2, 3]
a.insert(1, 99)       # Chèn 99 vào vị trí 1
a.insert(100, 88)     # Vị trí > len -> tự chèn vào cuối, không lỗi
print("Sau insert:", a)

x = [1, 2]
x.append([5, 6])      # Thêm cả list con thành phần tử lồng nhau
print("Dùng append([5, 6]):", x, "| len =", len(x))

y = [1, 2]
y.extend([5, 6])      # Nối rời từng phần tử vào cuối
y.extend((7, 8))      # extend nhận cả tuple, set, dict...
print("Dùng extend:", y, "| len =", len(y))`.trim(),
        output: String.raw`Sau insert: [1, 99, 2, 3, 88]
Dùng append([5, 6]): [1, 2, [5, 6]] | len = 3
Dùng extend: [1, 2, 5, 6, 7, 8] | len = 6`.trim(),
        note: "Câu hỏi phân biệt append vs extend rất hay ra thi: [1, 2].append([5, 6]) cho độ dài là 3, trong khi [1, 2].extend([5, 6]) cho độ dài là 4."
      },
      {
        heading: "7. Xóa phần tử: remove(), pop(), clear(), del",
        content: "<ul><li><code>lst.remove(giá_trị)</code>: Tìm và xóa <strong>phần tử ĐẦU TIÊN</strong> có giá trị bằng <code>giá_trị</code>. Nếu không tồn tại trong list sẽ báo lỗi <code>ValueError</code>.</li><li><code>lst.pop([vị_trí])</code>: Xóa và trả về phần tử tại <code>vị_trí</code>. Nếu không truyền đối số (<code>lst.pop()</code>), mặc định xóa phần tử <strong>cuối cùng</strong>. Nếu list rỗng hoặc chỉ số vượt phạm vi sẽ báo lỗi <code>IndexError</code>.</li><li><code>lst.clear()</code>: Xóa sạch mọi phần tử, biến list thành danh sách rỗng <code>[]</code> (biến vẫn tồn tại).</li><li><code>del lst[vị_trí]</code>: Xóa phần tử tại chỉ số (hoặc một lát cắt <code>del lst[1:3]</code>).</li><li><code>del lst</code>: <strong>Xóa hẳn biến đối tượng list khỏi bộ nhớ</strong> (truy cập lại <code>lst</code> sau đó sẽ báo <code>NameError</code>).</li></ul>",
        code: String.raw`lst = [10, 20, 30, 20, 40]
lst.remove(20)         # Chỉ xóa số 20 đầu tiên
print("Sau remove(20):", lst)

last = lst.pop()       # Xóa phần tử cuối (40)
first = lst.pop(0)     # Xóa phần tử tại index 0 (10)
print("Đã pop:", last, "và", first, "| Còn lại:", lst)

del lst[0]
lst.clear()
print("Sau clear():", lst)`.trim(),
        output: String.raw`Sau remove(20): [10, 30, 20, 40]
Đã pop: 40 và 10 | Còn lại: [30, 20]
Sau clear(): []`.trim()
      },
      {
        heading: "8. Sắp xếp, Đảo ngược, Sao chép & Nối List",
        content: "<ul><li><code>lst.sort(reverse=False, key=None)</code>: Sắp xếp danh sách tại chỗ (trả về <code>None</code>). Mặc định sắp tăng dần; truyền <code>reverse=True</code> để sắp giảm dần.</li><li><strong>Lưu ý sắp xếp chuỗi:</strong> Mặc định <code>sort()</code> phân biệt chữ HOA và chữ thường theo mã ASCII, nên <strong>tất cả chữ IN HOA sẽ đứng trước chữ thường</strong> (ví dụ <code>'Zebra'</code> đứng trước <code>'apple'</code>). Để sắp xếp không phân biệt hoa thường, dùng <code>lst.sort(key=str.lower)</code>.</li><li><code>sorted(lst)</code>: Hàm tích hợp trả về một danh sách mới đã sắp xếp, không làm thay đổi list gốc.</li><li><code>lst.reverse()</code>: Đảo ngược thứ tự các phần tử hiện tại của list tại chỗ.</li><li><strong>Sao chép độc lập:</strong> Dùng <code>b = a.copy()</code>, <code>b = list(a)</code> hoặc <code>b = a[:]</code> để tạo vùng nhớ mới độc lập với <code>a</code>.</li><li><strong>Nối 2 List:</strong> Dùng toán tử <code>c = a + b</code>, dùng vòng lặp kèm <code>append()</code>, hoặc dùng <code>a.extend(b)</code>.</li></ul>",
        code: String.raw`words = ["banana", "Orange", "Kiwi", "cherry"]
words.sort()
print("sort() mặc định (ASCII):", words)

words.sort(key=str.lower)
print("sort(key=str.lower):    ", words)

words.reverse()
print("Sau reverse():          ", words)

goc = [1, 2, 3]
sao_chep = goc.copy()   # Hoặc list(goc)
sao_chep[0] = 999
print("Gốc vẫn nguyên:", goc, "| Bản sao:", sao_chep)`.trim(),
        output: String.raw`sort() mặc định (ASCII): ['Kiwi', 'Orange', 'banana', 'cherry']
sort(key=str.lower):     ['banana', 'cherry', 'Kiwi', 'Orange']
Sau reverse():           ['Orange', 'Kiwi', 'cherry', 'banana']
Gốc vẫn nguyên: [1, 2, 3] | Bản sao: [999, 2, 3]`.trim()
      },
      {
        heading: "9. List đa chiều (Ma trận 2 chiều - 2D List)",
        content: "<p>List đa chiều là danh sách mà mỗi phần tử bên trong lại là một danh sách con, thường dùng để biểu diễn bảng hoặc ma trận 2D (<code>row x column</code>):</p><ul><li>Truy xuất phần tử dòng <code>r</code>, cột <code>c</code>: <code>matrix[r][c]</code>.</li><li>Duyệt ma trận bằng 2 vòng lặp <code>for</code> lồng nhau (dòng ngoài, cột trong).</li><li><strong>Cảnh báo khởi tạo ma trận bằng toán tử nhân <code>*</code>:</strong> Viết <code>mat = [[0] * col] * row</code> sẽ nhân bản <code>row</code> tham chiếu cùng trỏ tới <strong>một list dòng duy nhất</strong>! Khi gán <code>mat[0][1] = 9</code> thì cột 1 của TẤT CẢ các dòng đều biến thành <code>9</code>. Để các dòng độc lập, hãy dùng List Comprehension: <code>[[0] * col for _ in range(row)]</code>.</li></ul>",
        code: String.raw`# Khởi tạo bằng [[0]*col]*row -> Bẫy tham chiếu các dòng!
bad_mat = [[0] * 3] * 2
bad_mat[0][1] = 9
print("Dùng [[0]*3]*2 (dính tham chiếu):", bad_mat)

# Khởi tạo chuẩn độc lập từng dòng
good_mat = [[0] * 3 for _ in range(2)]
good_mat[0][1] = 9
print("Dùng List Comprehension (chuẩn): ", good_mat)

# Duyệt ma trận 2D bằng 2 vòng lặp for
for r in range(len(good_mat)):
    for c in range(len(good_mat[r])):
        print(good_mat[r][c], end=" ")
    print()`.trim(),
        output: String.raw`Dùng [[0]*3]*2 (dính tham chiếu): [[0, 9, 0], [0, 9, 0]]
Dùng List Comprehension (chuẩn):  [[0, 9, 0], [0, 0, 0]]
0 9 0 
0 0 0`.trim()
      }
    ]
  },

  // =========================================================================
  // CHƯƠNG 3: KIỂU DỮ LIỆU TUPLE, SET & DICTIONARY
  // =========================================================================
  {
    id: "ch3-tuple-set-dict",
    number: 3,
    title: "Kiểu dữ liệu Tuple, Set & Dictionary",
    subtitle: "Tính bất biến của Tuple & Unpacking *, phép toán tập hợp trên Set và cấu trúc khóa-giá trị Dictionary",
    badge: "Slide Tuple-Set-Dict (27 trang)",
    keyPoints: [
      "Tuple bất biến (immutable) và nhanh hơn List; khai báo Tuple 1 phần tử BẮT BUỘC có dấu phẩy: tup = (50, )",
      "Khi Unpacking Tuple với dấu * (VD (Ti, Teo, *AnhEm) = friends), biến có dấu * luôn nhận kiểu dữ liệu LIST",
      "Set không thứ tự, không chỉ mục, không trùng lặp; Set rỗng phải dùng set(); đặc biệt trong Set: 1 trùng với True, 0 trùng với False!",
      "Xóa phần tử trong Set: remove(x) BÁO LỖI KeyError nếu không thấy, còn discard(x) KHÔNG báo lỗi",
      "4 phép toán tập hợp Set: union (|), intersection (&), difference (-), symmetric_difference (^) cùng các bản _update",
      "Dictionary lưu cặp key:value, bảo toàn thứ tự từ Python 3.7+, key là duy nhất; popitem() xóa cặp cuối cùng (Python 3.7+)"
    ],
    sections: [
      {
        heading: "1. Tuple: Đặc điểm bất biến, Khai báo & Sửa đổi gián tiếp",
        content: "<p><code>Tuple</code> là kiểu danh sách <strong>có thứ tự</strong>, <strong>cho phép trùng lặp</strong> nhưng <strong>bất biến (<code>immutable</code> / <code>unchangeable</code>)</strong> — nghĩa là sau khi tạo không thể sửa, thêm hay xóa trực tiếp phần tử. Nhờ tính bất biến, Tuple tiết kiệm bộ nhớ và có tốc độ truy xuất nhanh hơn List.</p><ul><li>Khai báo với ngoặc tròn <code>()</code> hoặc hàm <code>tuple()</code>. Tuple rỗng: <code>tup = ()</code>.</li><li><strong>Quy tắc sống còn với Tuple 1 phần tử:</strong> Bắt buộc phải có dấu phẩy phía sau: <code>tup1 = (50, )</code>. Nếu viết <code>(50)</code> không có dấu phẩy, Python hiểu đó chỉ là dấu ngoặc toán học và biến mang kiểu <code>int</code>!</li><li><strong>Cách sửa/thêm/xóa gián tiếp:</strong> Ép kiểu <code>tuple &rarr; list</code>, thao tác chỉnh sửa trên <code>list</code>, rồi ép ngược lại <code>list &rarr; tuple</code>.</li><li><strong>Nối & Xóa Tuple:</strong> Dù không sửa được phần tử bên trong, ta vẫn được phép nối tạo tuple mới <code>tuple1 += (8, )</code> hoặc xóa hoàn toàn đối tượng bằng <code>del tuple1</code>.</li></ul>",
        code: String.raw`khong_phai_tuple = (50)
dung_la_tuple = (50, )
print("type((50))   =", type(khong_phai_tuple))
print("type((50,)) =", type(dung_la_tuple))

# Sửa phần tử gián tiếp qua list
tup = ("Táo", "Cam", "Xoài")
tam = list(tup)
tam[1] = "Ổi"
tup = tuple(tam)

# Nối thêm tuple 1 phần tử
tup += ("Nhãn", )
print("Tuple sau cập nhật:", tup)`.trim(),
        output: String.raw`type((50))   = <class 'int'>
type((50,)) = <class 'tuple'>
Tuple sau cập nhật: ('Táo', 'Ổi', 'Xoài', 'Nhãn')`.trim()
      },
      {
        heading: "2. Tuple: Packing, Unpacking với dấu * & Các phương thức",
        content: "<ul><li><strong>Packing (Đóng gói):</strong> Gán nhiều giá trị vào một biến Tuple.</li><li><strong>Unpacking (Giải nén):</strong> Trích xuất các giá trị của Tuple ra từng biến tương ứng ở vế trái.</li><li><strong>Dấu hoa thị <code>*</code> trong Unpacking:</strong> Khi số biến ít hơn số phần tử, ta được đặt <strong>duy nhất một dấu <code>*</code></strong> trước một biến để gom toàn bộ các phần tử dư còn lại. Lưu ý cực quan trọng: kết quả gán vào biến có dấu <code>*</code> mang kiểu <strong><code>list</code></strong> (không phải tuple)!</li><li><strong>2 phương thức của Tuple:</strong> <code>tup.count(val)</code> (đếm số lần xuất hiện của <code>val</code>) và <code>tup.index(val)</code> (trả về vị trí đầu tiên của <code>val</code>; nếu không tìm thấy báo lỗi <code>ValueError</code>). Hỗ trợ các toán tử <code>+</code>, <code>*</code>, <code>in</code> và hàm <code>len()</code>.</li></ul>",
        code: String.raw`friends = ("Tí", "Tèo", "Bình", "An", "Tèo")

# Unpacking với dấu *
(Ti, Teo, *AnhEm) = friends
print("Ti =", Ti, "| Teo =", Teo)
print("AnhEm =", AnhEm, "| Kiểu:", type(AnhEm))

# Đặt * ở giữa vẫn hợp lệ
(Dau, *Giua, Cuoi) = friends
print("Giua =", Giua, "| Cuoi =", Cuoi)
print("Số lần 'Tèo':", friends.count("Tèo"), "| Vị trí 'Bình':", friends.index("Bình"))`.trim(),
        output: String.raw`Ti = Tí | Teo = Tèo
AnhEm = ['Bình', 'An', 'Tèo'] | Kiểu: <class 'list'>
Giua = ['Tèo', 'Bình', 'An'] | Cuoi = Tèo
Số lần 'Tèo': 2 | Vị trí 'Bình': 2`.trim(),
        note: "Dù giải nén từ một Tuple, biến gắn dấu * (*AnhEm) luôn luôn trả về một LIST ['Bình', 'An', 'Tèo']."
      },
      {
        heading: "3. Set: Đặc điểm, Khai báo & Quy tắc trùng lặp Boolean",
        content: "<p><code>Set</code> (Tập hợp) có 3 đặc trưng cốt lõi:</p><ul><li><strong>Không có thứ tự (<code>unordered</code>):</strong> Thứ tự in ra có thể thay đổi và không cố định.</li><li><strong>Không đánh chỉ mục (<code>unindexed</code>):</strong> Không thể truy xuất kiểu <code>myset[0]</code> (sẽ báo lỗi <code>TypeError: 'set' object is not subscriptable</code>). Muốn đọc phần tử phải duyệt bằng vòng lặp <code>for</code> hoặc kiểm tra với <code>in</code>.</li><li><strong>Không chứa giá trị trùng lặp:</strong> Các phần tử trùng nhau tự động bị loại bỏ. Bản thân phần tử đã nằm trong Set không thể sửa đổi, nhưng ta có thể thêm mới hoặc xóa phần tử khỏi Set.</li><li><strong>Khai báo Set rỗng:</strong> Bắt buộc dùng <code>s = set()</code> (vì viết <code>s = {}</code> sẽ tạo ra một <code>dict</code> rỗng!).</li><li><strong>Quy tắc đặc biệt về Boolean trong Set:</strong> Python coi <strong><code>1</code> và <code>True</code> là CÙNG một giá trị</strong>, đồng thời coi <strong><code>0</code> và <code>False</code> là CÙNG một giá trị</strong>! Giá trị nào đứng trước sẽ được giữ lại.</li></ul>",
        code: String.raw`s_empty = set()
s = {"Python", 1, True, 0, False, "Python"}
print("Set sau khi khử trùng lặp:", s)
print("Độ dài Set:", len(s))
print("Kiểu của {}:", type({}), "| Kiểu của set():", type(s_empty))`.trim(),
        output: String.raw`Set sau khi khử trùng lặp: {0, 1, 'Python'}
Độ dài Set: 3
Kiểu của {}: <class 'dict'> | Kiểu của set(): <class 'set'>`.trim(),
        note: "Trong ví dụ trên, 1 đứng trước True nên giữ lại 1 (bỏ True); 0 đứng trước False nên giữ lại 0 (bỏ False). Nếu {True, 1} thì kết quả giữ lại {True}!"
      },
      {
        heading: "4. Set: Thêm, Xóa & Các phép toán Tập hợp",
        content: "<ul><li><strong>Thêm phần tử:</strong> <code>s.add(val)</code> thêm 1 phần tử; <code>s.update(iterable)</code> hợp thêm các phần tử từ một set, list, tuple hoặc dict khác vào <code>s</code>.</li><li><strong>Xóa phần tử (phân biệt kỹ khi thi):</strong><ul><li><code>s.remove(val)</code>: Xóa <code>val</code>, nếu không tồn tại sẽ <strong>BÁO LỖI <code>KeyError</code></strong>.</li><li><code>s.discard(val)</code>: Xóa <code>val</code>, nếu không tồn tại thì bỏ qua, <strong>KHÔNG báo lỗi</strong>.</li><li><code>s.pop()</code>: Xóa và trả về một phần tử bất kỳ (do Set không có thứ tự nên không biết trước phần tử nào bị xóa).</li><li><code>s.clear()</code> làm rỗng thành <code>set()</code>; <code>del s</code> xóa hẳn tập hợp khỏi bộ nhớ.</li></ul></li></ul>",
        table: {
          headers: ["Phép toán tập hợp", "Phương thức trả về Set mới", "Toán tử", "Phương thức cập nhật tại chỗ"],
          rows: [
            ["Hợp (lấy tất cả phần tử của 2 tập)", "A.union(B)", "A | B", "A.update(B) hoặc A |= B"],
            ["Giao (chỉ phần tử chung ở cả 2 tập)", "A.intersection(B)", "A & B", "A.intersection_update(B) hoặc A &= B"],
            ["Hiệu (có trong A nhưng không có trong B)", "A.difference(B)", "A - B", "A.difference_update(B) hoặc A -= B"],
            ["Hiệu đối xứng (không xuất hiện đồng thời)", "A.symmetric_difference(B)", "A ^ B", "A.symmetric_difference_update(B) hoặc A ^= B"]
          ]
        },
        code: String.raw`A = {1, 2, 3, 4}
B = {3, 4, 5, 6}

A.discard(999)  # Không tồn tại nhưng KHÔNG báo lỗi
print("Hợp (A | B):             ", A | B)
print("Giao (A & B):            ", A & B)
print("Hiệu (A - B):            ", A - B)
print("Hiệu đối xứng (A ^ B):   ", A ^ B)`.trim(),
        output: String.raw`Hợp (A | B):              {1, 2, 3, 4, 5, 6}
Giao (A & B):             {3, 4}
Hiệu (A - B):             {1, 2}
Hiệu đối xứng (A ^ B):    {1, 2, 5, 6}`.trim()
      },
      {
        heading: "5. Dictionary: Khai báo, Truy xuất, Cập nhật & Xóa",
        content: "<p><code>Dictionary</code> (Từ điển) lưu trữ dữ liệu theo từng cặp <code>key : value</code> (mỗi cặp gọi là một <em>item</em>):</p><ul><li>Khai báo bằng ngoặc nhọn <code>{'name': 'Tran', 'age': 37}</code> hoặc hàm tạo <code>dict(name='Tran', age=37)</code>.</li><li>Từ <strong>Python 3.7+</strong>, Dictionary có thứ tự (giữ đúng thứ tự chèn key).</li><li><strong>Key phải là duy nhất (<code>unique</code>)</strong> và thuộc kiểu bất biến (<code>str</code>, <code>int</code>, <code>float</code>, <code>tuple</code>...). Nếu khai báo trùng key, giá trị khai báo sau cùng sẽ ghi đè giá trị trước.</li><li><strong>Truy xuất:</strong> <code>d['key']</code> (báo lỗi <code>KeyError</code> nếu không có key) hoặc <code>d.get('key', default)</code> (an toàn, trả về <code>None</code> hoặc <code>default</code> nếu không thấy). Kiểm tra khóa bằng <code>if key in d:</code>.</li><li><strong>Thêm / Cập nhật:</strong> Gán trực tiếp <code>d['k'] = v</code> hoặc gọi <code>d.update({'k': v})</code>.</li><li><strong>Xóa phần tử:</strong> <code>d.pop('key')</code> xóa theo khóa chỉ định; <code>d.popitem()</code> xóa và trả về <strong>cặp <code>(key, value)</code> được thêm vào cuối cùng</strong> (trong Python 3.7+; các bản trước 3.7 xóa ngẫu nhiên); <code>d.clear()</code> làm rỗng <code>{}</code>; <code>del d['key']</code> hoặc <code>del d</code>.</li></ul>",
        code: String.raw`sv = dict(mssv="23110001", ten="Khải", diem=8.5)
sv["diem"] = 9.0                  # Cập nhật value
sv.update({"khoa": "CNTT"})       # Thêm item mới

print("Tên:", sv["ten"], "| Lớp:", sv.get("lop", "Chưa phân lớp"))
cuoi = sv.popitem()               # Xóa cặp thêm cuối cùng ('khoa', 'CNTT')
print("Đã popitem:", cuoi, "| Còn lại:", sv)`.trim(),
        output: String.raw`Tên: Khải | Lớp: Chưa phân lớp
Đã popitem: ('khoa', 'CNTT') | Còn lại: {'mssv': '23110001', 'ten': 'Khải', 'diem': 9.0}`.trim()
      },
      {
        heading: "6. Dictionary: Duyệt & Bảng tổng hợp hàm / phương thức",
        content: "<p>Khi duyệt Dictionary bằng <code>for x in mydict:</code>, biến <code>x</code> mặc định nhận các <strong><code>key</code></strong>. Có thể kết hợp với <code>keys()</code>, <code>values()</code> và <code>items()</code> để duyệt linh hoạt, đồng thời dùng <code>mydict.copy()</code> hoặc <code>dict(mydict)</code> để sao chép vùng nhớ độc lập.</p>",
        table: {
          headers: ["Hàm / Phương thức", "Công dụng"],
          rows: [
            ["d.keys()", "Trả về danh sách view chứa tất cả các khóa (keys)"],
            ["d.values()", "Trả về danh sách view chứa tất cả các giá trị (values)"],
            ["d.items()", "Trả về danh sách các tuple dạng (key, value)"],
            ["d.get(k[, default])", "Lấy giá trị ứng với khóa k, không lỗi nếu vắng khóa"],
            ["d.update(dict2)", "Cập nhật hoặc bổ sung các cặp key:value từ dict2 sang d"],
            ["d.copy()", "Tạo bản sao nông (shallow copy) độc lập của từ điển"],
            ["len(d)", "Trả về tổng số cặp key:value hiện có trong từ điển"],
            ["str(d)", "Biểu diễn toàn bộ từ điển dưới dạng chuỗi ký tự in được"]
          ]
        },
        code: String.raw`diem_mon = {"Toán": 8.5, "Python": 9.5, "Anh": 8.0}
for mon, diem in diem_mon.items():
    print(f"- {mon}: {diem}")
print("Chuỗi dict:", str(diem_mon), "| Số môn:", len(diem_mon))`.trim(),
        output: String.raw`- Toán: 8.5
- Python: 9.5
- Anh: 8.0
Chuỗi dict: {'Toán': 8.5, 'Python': 9.5, 'Anh': 8.0} | Số môn: 3`.trim()
      }
    ]
  },

  // =========================================================================
  // CHƯƠNG 4: XỬ LÝ CHUỖI (STRING)
  // =========================================================================
  {
    id: "ch4-string",
    number: 4,
    title: "Xử lý Chuỗi (String)",
    subtitle: "Phương thức chuỗi, kiểm tra ký tự, định dạng %, .format(), bảng ký tự thoát Escape Sequence và Unicode",
    badge: "Slide Chuỗi (16 trang)",
    keyPoints: [
      "Python KHÔNG có kiểu ký tự (char) riêng (ký tự là chuỗi dài 1); chuỗi là mảng byte Unicode bất biến, index từ 0",
      "Chuỗi 1 dòng dùng '...' hoặc \"...\"; chuỗi nhiều dòng dùng '''...''' hoặc \"\"\"...\"\"\"",
      "find() và rfind() trả về -1 khi không tìm thấy chuỗi con (phân biệt chữ hoa/thường), không ném lỗi",
      "isalnum() chỉ trả về True khi mọi ký tự đều là chữ hoặc số ('FIT-UTE'.isalnum() là False do chứa dấu '-')",
      "Căn lề chuỗi bằng center(), rjust(), ljust() (lưu ý slide trang 12 ghi chữ lright ở mô tả nhưng hàm chuẩn Python là ljust)",
      "Nắm vững 13 toán tử định dạng %, 11 ký tự thoát Escape Sequence kèm mã Hex (0x07..0x20) và chuỗi Unicode u'\\u265E'"
    ],
    sections: [
      {
        heading: "1. Cấu trúc Chuỗi & Đặc điểm lưu trữ",
        content: "<ul><li><strong>Khai báo chuỗi 1 dòng:</strong> Bọc trong cặp dấu nháy đơn <code>'...'</code> hoặc nháy kép <code>\"...\"</code>.</li><li><strong>Khai báo chuỗi nhiều dòng:</strong> Bọc trong cặp 3 nháy đơn <code>'''...'''</code> hoặc 3 nháy kép <code>\"\"\"...\"\"\"</code> (giữ nguyên các dấu xuống dòng bên trong).</li><li>Trong Python, chuỗi là mảng các byte đại diện cho ký tự Unicode và mang tính <strong>bất biến (<code>immutable</code>)</strong> — không thể gán trực tiếp <code>s[0] = 'A'</code>.</li><li>Python <strong>không có kiểu dữ liệu ký tự (<code>char</code>) riêng biệt</strong>; một ký tự đơn lẻ thực chất là một chuỗi có độ dài bằng <code>1</code>.</li><li>Truy xuất phần tử theo chỉ số bắt đầu từ <code>0</code> (và chỉ số âm từ <code>-1</code>) cùng cú pháp cắt lát <code>s[start:end]</code> hoàn toàn giống List.</li></ul>",
        code: String.raw`s1 = "HCMUTE"
s2 = """Khoa CNTT
ĐH Sư phạm Kỹ thuật TP.HCM"""
print("Ký tự đầu:", s1[0], "| Độ dài:", len(s1), "| Cắt lát:", s1[3:])
print(s2)`.trim(),
        output: String.raw`Ký tự đầu: H | Độ dài: 6 | Cắt lát: UTE
Khoa CNTT
ĐH Sư phạm Kỹ thuật TP.HCM`.trim()
      },
      {
        heading: "2. Nhóm phương thức xử lý chuỗi cơ bản",
        content: "<p>Vì chuỗi là bất biến, mọi phương thức biến đổi chuỗi đều <strong>trả về chuỗi mới</strong> chứ không sửa chuỗi gốc:</p><ul><li><code>s.strip()</code>: Xóa khoảng trắng thừa ở hai đầu chuỗi.</li><li><code>s.lower()</code> / <code>s.upper()</code>: Chuyển toàn bộ chuỗi sang chữ thường / chữ IN HOA.</li><li><code>s.capitalize()</code>: Viết hoa ký tự đầu tiên của chuỗi, tất cả ký tự còn lại chuyển thành chữ thường.</li><li><code>s.replace(old, new)</code>: Thay thế mọi chuỗi con <code>old</code> bằng <code>new</code>.</li><li><code>s.split(sep)</code>: Tách chuỗi thành một <code>list</code> các chuỗi con theo ký tự phân cách <code>sep</code>.</li><li><code>sep.join(iterable)</code>: Nối danh sách các chuỗi thành 1 chuỗi duy nhất, ngăn cách bởi <code>sep</code>.</li><li><code>sub in s</code> / <code>sub not in s</code>: Kiểm tra chuỗi con tồn tại; <code>s.startswith(p)</code> / <code>s.endswith(p)</code> kiểm tra tiền tố / hậu tố.</li><li><code>s.find(sub)</code> &amp; <code>s.rfind(sub)</code>: Tìm vị trí xuất hiện đầu tiên (từ trái) hoặc cuối cùng (từ phải). Có phân biệt hoa/thường và <strong>trả về <code>-1</code> nếu không tìm thấy</strong>.</li><li><code>s.count(sub)</code>: Đếm số lần chuỗi con <code>sub</code> xuất hiện không chồng lấp.</li></ul>",
        code: String.raw`s = "  xin chào Python, học Python vui!  "
clean = s.strip()
print("capitalize():", clean.capitalize())
print("find('Python'):", clean.find("Python"), "| rfind('Python'):", clean.rfind("Python"))
print("find('Java'):  ", clean.find("Java"))

words = clean.replace("!", "").split(", ")
print("split:", words)
print("join: ", " | ".join(words))`.trim(),
        output: String.raw`capitalize(): Xin chào python, học python vui!
find('Python'): 9 | rfind('Python'): 21
find('Java'):   -1
split: ['xin chào Python', 'học Python vui']
join:  xin chào Python | học Python vui`.trim()
      },
      {
        heading: "3. Nhóm hàm Kiểm tra, Căn lề & Định dạng .format()",
        content: "<ul><li><strong>Kiểm tra dạng ký tự (chuỗi phải không rỗng):</strong><ul><li><code>s.isalnum()</code>: Trả về <code>True</code> nếu TẤT CẢ ký tự chỉ gồm chữ cái hoặc chữ số (không có khoảng trắng hay ký tự đặc biệt). Ví dụ: <code>'FIT-UTE'.isalnum()</code> trả về <strong><code>False</code></strong> vì chứa dấu gạch ngang <code>'-'</code>!</li><li><code>s.isalpha()</code>: Trả về <code>True</code> nếu chỉ gồm toàn chữ cái.</li><li><code>s.isdigit()</code>: Trả về <code>True</code> nếu chỉ gồm toàn chữ số.</li></ul></li><li><strong>Căn lề chuỗi trong độ rộng <code>len</code> (điền ký tự <code>char</code>, mặc định là khoảng trắng):</strong><ul><li><code>s.center(len, char)</code>: Căn giữa chuỗi.</li><li><code>s.rjust(len, char)</code>: Căn lề phải (đệm ký tự vào bên trái).</li><li><code>s.ljust(len, char)</code>: Căn lề trái (đệm ký tự vào bên phải). <em>(Lưu ý theo slide trang 12: dòng tiêu đề mô tả in nhầm chữ <code>lright</code>, nhưng hàm hợp lệ của Python trong code ví dụ là <code>ljust</code>).</em></li></ul></li><li><strong>Phương thức <code>.format()</code>:</strong> Đặt các vùng giữ chỗ <code>{0}</code>, <code>{1}</code>... vào chuỗi mẫu để truyền đối số linh hoạt: <code>'{0} đạt {1:.2f} điểm'.format('An', 9.256)</code>.</li></ul>",
        code: String.raw`print("'FITUTE2026'.isalnum() =", "FITUTE2026".isalnum())
print("'FIT-UTE'.isalnum()    =", "FIT-UTE".isalnum())
print("'12345'.isdigit()      =", "12345".isdigit())

title = "PYTHON"
print(title.center(14, "*"))
print(title.rjust(14, "-"))
print(title.ljust(14, "-"))
print("Môn {0} tại {1} có mã {2}".format("Python", "HCMUTE", "IPPA233277"))`.trim(),
        output: String.raw`'FITUTE2026'.isalnum() = True
'FIT-UTE'.isalnum()    = False
'12345'.isdigit()      = True
****PYTHON****
--------PYTHON
PYTHON--------
Môn Python tại HCMUTE có mã IPPA233277`.trim()
      },
      {
        heading: "4. Bảng toán tử định dạng chuỗi %",
        content: "<p>Toán tử <code>%</code> cho phép định dạng chuỗi theo phong cách C truyền thống: <code>\"chuỗi_mẫu %mã\" % (danh_sách_giá_trị)</code>. Dưới đây là đầy đủ 13 mã định dạng trong slide:</p>",
        table: {
          headers: ["Mã định dạng", "Ý nghĩa chuyển đổi"],
          rows: [
            ["%c", "Một ký tự đơn (nhận ký tự hoặc mã số ASCII/Unicode)"],
            ["%s", "Chuỗi ký tự (chuyển đổi đối tượng qua hàm str())"],
            ["%i", "Số nguyên thập phân có dấu (signed decimal integer)"],
            ["%d", "Số nguyên thập phân có dấu (tương đương %i)"],
            ["%u", "Số nguyên thập phân không dấu (cổ điển; trong Python 3 hoạt động tương đương %d)"],
            ["%o", "Số nguyên ở hệ bát phân (Octal - cơ số 8)"],
            ["%x", "Số nguyên ở hệ thập lục phân chữ thường (Hexadecimal: 0-9, a-f)"],
            ["%X", "Số nguyên ở hệ thập lục phân chữ IN HOA (Hexadecimal: 0-9, A-F)"],
            ["%e", "Số thực dạng ký hiệu khoa học với chữ 'e' thường (VD: 1.250000e+02)"],
            ["%E", "Số thực dạng ký hiệu khoa học với chữ 'E' HOA (VD: 1.250000E+02)"],
            ["%f", "Số thực dấu chấm động thập phân (mặc định 6 chữ số sau dấu chấm)"],
            ["%g", "Tự chọn dạng ngắn gọn hơn giữa %f và %e"],
            ["%G", "Tự chọn dạng ngắn gọn hơn giữa %f và %E"]
          ]
        },
        code: String.raw`n = 255
pi = 3.14159265
print("Thập phân: %d | Hệ 8: %o | Hệ 16: %x / %X" % (n, n, n, n))
print("Ký tự 65: %c | Float: %.2f | Khoa học: %.2e" % (65, pi, 12500.0))`.trim(),
        output: String.raw`Thập phân: 255 | Hệ 8: 377 | Hệ 16: ff / FF
Ký tự 65: A | Float: 3.14 | Khoa học: 1.25e+04`.trim()
      },
      {
        heading: "5. Bảng Ký tự thoát (Escape Sequence) & Chuỗi Unicode",
        content: "<p>Ký tự thoát bắt đầu bằng dấu gạch chéo ngược <code>\\</code> dùng để biểu diễn các ký tự điều khiển đặc biệt không gõ trực tiếp được. Về mã hóa văn bản, slide cũng phân biệt chuỗi ASCII 8-bit cổ điển với <strong>chuỗi Unicode 16-bit/32-bit</strong> có tiền tố <code>u'...'</code> (trong Python 3 mọi chuỗi mặc định đều là Unicode, nhưng cú pháp <code>u'\\uXXXX'</code> vẫn được hỗ trợ đầy đủ).</p>",
        table: {
          headers: ["Ký tự thoát", "Mã Hex (Hệ 16)", "Tên gọi / Ý nghĩa theo Slide"],
          rows: [
            [String.raw`\a`, "0x07", "Bell hoặc Alert (tiếng chuông cảnh báo)"],
            [String.raw`\b`, "0x08", "Backspace (xóa lùi 1 ký tự)"],
            [String.raw`\e`, "0x1b", "Escape (ký hiệu mã thoát ASCII trong bảng slide)"],
            [String.raw`\f`, "0x0c", "Formfeed (sang trang mới)"],
            [String.raw`\n`, "0x0a", "Newline (xuống dòng mới)"],
            [String.raw`\r`, "0x0d", "Carriage return (đưa con trỏ về đầu dòng hiện tại)"],
            [String.raw`\s`, "0x20", "Space (ký hiệu khoảng trắng 0x20 trong bảng slide)"],
            [String.raw`\t`, "0x09", "Horizontal Tab (dấu tab ngang)"],
            [String.raw`\v`, "0x0b", "Vertical Tab (dấu tab dọc)"],
            [String.raw`\nnn`, "Hệ 8 (Octal)", "Ký tự có giá trị mã bát phân nnn (n từ 0 đến 7)"],
            [String.raw`\xnn`, "Hệ 16 (Hex)", "Ký tự có giá trị mã thập lục phân nn (0-9, a-f, A-F)"]
          ]
        },
        code: String.raw`print("Dòng 1\nDòng 2\tCách 1 tab")
print("Mã Hex \\x41 =", "\x41", "| Mã Octal \\102 =", "\102")
co_vua = u'\u265E \u265F'
print("Chuỗi Unicode 16-bit (quân Mã & Tốt đen):", co_vua)`.trim(),
        output: String.raw`Dòng 1
Dòng 2	Cách 1 tab
Mã Hex \x41 = A | Mã Octal \102 = B
Chuỗi Unicode 16-bit (quân Mã & Tốt đen): ♞ ♟`.trim(),
        note: "Trong bảng tổng hợp của slide liệt kê cả \\e (0x1b) và \\s (0x20) để đối chiếu mã ASCII, nhưng trong chuỗi Python chuẩn nếu muốn gọi ký tự Escape 0x1b hãy viết '\\x1b' và khoảng trắng gõ phím cách hoặc '\\x20' (vì '\\e', '\\s' không phải escape sequence thực thi riêng của Python)."
      }
    ]
  },

  // =========================================================================
  // CHƯƠNG 5: HÀM (FUNCTION) & MODULE
  // =========================================================================
  {
    id: "ch5-function",
    number: 5,
    title: "Hàm (Function) & Module",
    subtitle: "Cơ chế ngăn xếp LIFO, phạm vi biến global/nonlocal, tham số /, *, *args, **kwargs, Lambda, Đệ quy, datetime & Module",
    badge: "Slide Hàm (36 trang)",
    keyPoints: [
      "Hàm gồm 2 loại: Built-in function và User-defined function; phải khai báo trước khi gọi; ngăn xếp gọi hàm chạy theo nguyên tắc LIFO (Last - In - First - Out)",
      "Phạm vi biến: dùng global để sửa biến toàn cục, dùng nonlocal trong hàm lồng nhau để sửa biến của hàm cha bao ngoài",
      "Ràng buộc tham số: dấu / ở cuối bắt buộc truyền theo vị trí (def f(x, /):), dấu * ở đầu bắt buộc truyền theo keyword (def f(*, x):); *args nhận tuple, **kwargs nhận dict",
      "Biểu thức lambda: hàm ẩn danh có thể có nhiều tham số nhưng CHỈ chứa 1 biểu thức đơn duy nhất",
      "Đệ quy (Recursion) cần điều kiện dừng; giới hạn độ sâu đệ quy mặc định của Python là 1000 (vượt quá gây RecursionError)",
      "Nắm vững thư viện math (lượng giác tính bằng radian), round(val, -2), 26 mã định dạng strftime của datetime và 4 cách import module"
    ],
    sections: [
      {
        heading: "1. Khái niệm, Phân loại, Cấu trúc Hàm & Cơ chế LIFO",
        content: "<p><strong>Hàm (Function / Subroutine / Module)</strong> là khối mã độc lập thực hiện một tác vụ cụ thể, giúp tái sử dụng code và chia nhỏ chương trình dễ bảo trì.</p><ul><li><strong>2 loại hàm chính:</strong> <code>Built-in function</code> (hàm xây dựng sẵn của Python và thư viện như <code>print()</code>, <code>len()</code>, <code>round()</code>) và <code>User-defined function</code> (hàm do người dùng tự định nghĩa bằng từ khóa <code>def</code>).</li><li><strong>Quy tắc gọi hàm:</strong> Hàm bắt buộc phải được khai báo định nghĩa <strong>trước</strong> dòng lệnh gọi nó.</li><li><strong>Cấu trúc chuẩn:</strong> Dòng <code>def function_name(parameters):</code>, theo sau là chuỗi tài liệu <code>\"\"\"docstring\"\"\"</code> (tùy chọn, đọc qua <code>func.__doc__</code>), phần thân hàm thụt lề và lệnh <code>return</code> (nếu không viết <code>return</code>, hàm mặc định trả về <code>None</code>).</li><li><strong>Nguyên tắc hoạt động LIFO (Last - In - First - Out):</strong> Các lời gọi hàm được đẩy vào ngăn xếp (<em>Call Stack</em>). Hàm nào được gọi <strong>sau cùng</strong> sẽ hoàn tất và thoát ra <strong>đầu tiên</strong>.</li></ul>",
        code: String.raw`def tinh_dien_tich_hcn(dai, rong):
    """Hàm tính và trả về diện tích hình chữ nhật."""
    return dai * rong

print("Docstring:", tinh_dien_tich_hcn.__doc__)
print("Diện tích:", tinh_dien_tich_hcn(8, 5))`.trim(),
        output: String.raw`Docstring: Hàm tính và trả về diện tích hình chữ nhật.
Diện tích: 40`.trim()
      },
      {
        heading: "2. Phạm vi biến (Variable Scope): Local, Global & Nonlocal",
        content: "<ul><li><strong>Biến cục bộ (<code>Local variable</code>):</strong> Khai báo bên trong hàm, chỉ tồn tại trong thời gian hàm chạy và bị hủy khi hàm kết thúc.</li><li><strong>Biến toàn cục (<code>Global variable</code>):</strong> Khai báo ngoài mọi hàm, có thể <em>đọc</em> từ bên trong hàm. Tuy nhiên, nếu bên trong hàm thực hiện phép gán/cập nhật (như <code>count += 1</code>) lên biến trùng tên toàn cục mà thiếu khai báo <code>global count</code>, Python sẽ báo lỗi <code>UnboundLocalError</code>!</li><li><strong>Từ khóa <code>global</code>:</strong> Cho phép hàm truy cập và thay đổi trực tiếp biến toàn cục bên ngoài.</li><li><strong>Từ khóa <code>nonlocal</code>:</strong> Dùng trong <strong>hàm lồng nhau</strong> (<code>inner</code> nằm trong <code>outer</code>) để tham chiếu và thay đổi biến cục bộ của hàm cha bao ngoài gần nhất (<code>outer</code>).</li></ul>",
        code: String.raw`dem = 10

def tang_toan_cuc():
    global dem
    dem += 5

def outer():
    msg = "Ban đầu"
    def inner():
        nonlocal msg
        msg = "Đã sửa bởi inner (nonlocal)"
    inner()
    return msg

tang_toan_cuc()
print("Biến global dem =", dem)
print("Kết quả outer() =", outer())`.trim(),
        output: String.raw`Biến global dem = 15
Kết quả outer() = Đã sửa bởi inner (nonlocal)`.trim(),
        note: "Bẫy thi cực phổ biến: cho x = 5 ở ngoài, bên trong hàm def f(): x = x + 1 rồi gọi f(). Kết quả là LỖI UnboundLocalError chứ không phải 6, vì thiếu dòng global x!"
      },
      {
        heading: "3. Tham số Mặc định, Ràng buộc Vị trí (/), Keyword (*) & *args, **kwargs",
        content: "<ul><li><strong>Tham số mặc định:</strong> <code>def chao(ten, loi_chao='Xin chào'):</code> — các tham số có giá trị mặc định bắt buộc phải đặt ở <strong>sau</strong> các tham số thường.</li><li><strong>Chỉ truyền theo vị trí (Positional-only <code>/</code>):</strong> Đặt dấu <code>/</code> ở sau tham số như <code>def f(x, /):</code> &rarr; bắt buộc gọi <code>f(10)</code>, nếu gọi <code>f(x=10)</code> sẽ báo lỗi <code>TypeError</code>.</li><li><strong>Chỉ truyền theo tên từ khóa (Keyword-only <code>*</code>):</strong> Đặt dấu <code>*</code> ở trước tham số như <code>def f(*, x):</code> &rarr; bắt buộc gọi <code>f(x=10)</code>, nếu gọi <code>f(10)</code> sẽ báo lỗi <code>TypeError</code>.</li><li><strong><code>*args</code> (Arbitrary Positional Arguments):</strong> Gom số lượng tùy ý các đối số truyền theo vị trí vào một <strong><code>tuple</code></strong>.</li><li><strong><code>**kwargs</code> (Arbitrary Keyword Arguments):</strong> Gom số lượng tùy ý các đối số truyền dạng <code>key=value</code> vào một <strong><code>dict</code></strong> (dictionary).</li></ul>",
        code: String.raw`def chi_vi_tri(x, /):
    return x * 2

def chi_keyword(*, x):
    return x + 10

def tong_hop(*args, **kwargs):
    print("args  =", args, "| kiểu:", type(args))
    print("kwargs=", kwargs, "| kiểu:", type(kwargs))

print(chi_vi_tri(5), "|", chi_keyword(x=5))
tong_hop(10, 20, 30, mon="Python", nam=2026)`.trim(),
        output: String.raw`10 | 15
args  = (10, 20, 30) | kiểu: <class 'tuple'>
kwargs= {'mon': 'Python', 'nam': 2026} | kiểu: <class 'dict'>`.trim()
      },
      {
        heading: "4. Biểu thức Lambda (Hàm ẩn danh)",
        content: "<p><code>lambda</code> dùng để tạo nhanh một hàm nhỏ không cần đặt tên (<em>anonymous function</em>):</p><p><code>lambda param1, param2, ... : expression</code></p><ul><li>Có thể nhận <strong>nhiều tham số</strong> đầu vào, nhưng phần thân <strong>chỉ được chứa duy nhất 1 biểu thức đơn</strong> (không chứa lệnh gán, vòng lặp thường hay từ khóa <code>return</code>).</li><li>Giá trị của biểu thức được tự động trả về. Rất tiện lợi khi truyền hàm làm đối số cho một hàm bậc cao khác (như <code>handle(f, x)</code>, <code>sort(key=...)</code>).</li></ul>",
        code: String.raw`def handle(f, x):
    return f(x)

tong = lambda a, b: a + b
print("Lambda 2 tham số:", tong(7, 8))
print("Truyền lambda vào handle:", handle(lambda n: n ** 3, 4))`.trim(),
        output: String.raw`Lambda 2 tham số: 15
Truyền lambda vào handle: 64`.trim()
      },
      {
        heading: "5. Hàm Đệ quy (Recursion) & Giới hạn độ sâu 1000",
        content: "<p>Hàm đệ quy là hàm tự gọi lại chính nó để giải quyết bài toán con nhỏ hơn có cùng cấu trúc:</p><ul><li>Bắt buộc phải có <strong>điều kiện dừng (base case)</strong> để kết thúc chuỗi gọi, tránh lặp vô tận.</li><li><strong>Giới hạn đệ quy mặc định của Python là <code>1000</code> lần gọi</strong> (kiểm tra bằng <code>sys.getrecursionlimit()</code>). Nếu đệ quy sâu quá 1000 mức, Python ném lỗi <code>RecursionError: maximum recursion depth exceeded</code>.</li><li>Mọi bài toán đệ quy đều có thể <strong>khử đệ quy</strong> bằng vòng lặp (<code>for</code> / <code>while</code>) để tiết kiệm bộ nhớ Call Stack và tăng tốc độ chạy (đặc biệt với dãy Fibonacci).</li></ul>",
        code: String.raw`import sys

def factorial(n):
    if n == 0 or n == 1:
        return 1
    return n * factorial(n - 1)

def fib_khu_de_quy(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

print("Giới hạn đệ quy mặc định:", sys.getrecursionlimit())
print("5! =", factorial(5))
print("Fibonacci thứ 10 =", fib_khu_de_quy(10))`.trim(),
        output: String.raw`Giới hạn đệ quy mặc định: 1000
5! = 120
Fibonacci thứ 10 = 55`.trim()
      },
      {
        heading: "6. Các hàm thông dụng: math, round, random, eval, exit",
        content: "<ul><li><strong>Thư viện <code>math</code>:</strong> <code>math.sqrt(x)</code> (căn bậc 2), <code>math.pow(x, y)</code> (lũy thừa trả về <code>float</code>), <code>math.exp(x)</code> ($e^x$), <code>math.log(x[, base])</code> (logarit tự nhiên cơ số $e$ hoặc cơ số <code>base</code>), <code>math.log10(x)</code>, <code>math.fabs(x)</code> (trị tuyệt đối kiểu <code>float</code>). Các hàm lượng giác <code>sin</code>, <code>cos</code>, <code>tan</code> <strong>nhận góc tính bằng Radian</strong>; đổi đơn vị qua <code>math.radians(deg)</code> và <code>math.degrees(rad)</code>.</li><li><strong>Hàm <code>round(val[, precision])</code>:</strong> Làm tròn số đến <code>precision</code> chữ số thập phân. Khi <strong><code>precision</code> là số nguyên âm</strong>, hàm làm tròn sang phần nguyên bên trái dấu chấm (<code>-1</code>: hàng chục, <code>-2</code>: hàng trăm...).</li><li><strong><code>random.randrange(start, stop[, step])</code>:</strong> Sinh số nguyên ngẫu nhiên nằm trong nửa khoảng <code>[start, stop)</code> theo bước nhảy <code>step</code>.</li><li><strong><code>eval(chuỗi_biểu_thức)</code>:</strong> Phân tích và tính toán trực tiếp một chuỗi biểu thức Python hợp lệ.</li><li><strong><code>exit()</code>:</strong> Dừng và thoát chương trình ngay lập tức.</li></ul>",
        code: String.raw`import math, random

print("sin(30 độ) =", round(math.sin(math.radians(30)), 4))
print("log10(1000) =", math.log10(1000), "| fabs(-7) =", math.fabs(-7))
print("round(1268.45, -2) =", round(1268.45, -2))
random.seed(42)
print("randrange(0, 10, 2) =", random.randrange(0, 10, 2))
print("eval('2 + 3 * 4') =", eval("2 + 3 * 4"))`.trim(),
        output: String.raw`sin(30 độ) = 0.5
log10(1000) = 3.0 | fabs(-7) = 7.0
round(1268.45, -2) = 1300.0
randrange(0, 10, 2) = 2
eval('2 + 3 * 4') = 14`.trim()
      },
      {
        heading: "7. Xử lý Thời gian datetime & Bảng 26 mã định dạng strftime()",
        content: "<p>Sử dụng <code>import datetime</code>: lấy thời điểm hiện tại bằng <code>datetime.datetime.now()</code>, tạo ngày cụ thể bằng <code>datetime.datetime(year, month, day)</code> và xuất chuỗi theo định dạng tùy ý qua phương thức <code>dt.strftime(format_string)</code>. Dưới đây là bảng đầy đủ 26 mã trong slide:</p>",
        table: {
          headers: ["Mã", "Ý nghĩa kết quả", "Ví dụ"],
          rows: [
            ["%a / %A", "Tên thứ viết tắt / viết đầy đủ tiếng Anh", "Wed / Wednesday"],
            ["%w", "Thứ trong tuần dạng số từ 0 đến 6 (0 là Sunday - Chủ nhật!)", "3"],
            ["%d", "Ngày trong tháng có đệm số 0 (01-31)", "05"],
            ["%b / %B", "Tên tháng viết tắt / viết đầy đủ", "Sep / September"],
            ["%m", "Tháng dạng số có đệm số 0 (01-12)", "09"],
            ["%y / %Y", "Năm 2 chữ số cuối / Năm đầy đủ 4 chữ số", "26 / 2026"],
            ["%H / %I", "Giờ hệ 24h (00-23) / Giờ hệ 12h (01-12)", "14 / 02"],
            ["%p", "Ký hiệu buổi AM hoặc PM", "PM"],
            ["%M / %S", "Phút (00-59) / Giây (00-59)", "30 / 08"],
            ["%f", "Microsecond (000000-999999)", "000000"],
            ["%z / %Z", "Độ lệch múi giờ UTC / Tên múi giờ", "+0700 / ICT"],
            ["%j", "Ngày thứ mấy trong năm (001-366)", "248"],
            ["%U", "Số thứ tự tuần trong năm (Chủ nhật là ngày đầu tuần, 00-53)", "35"],
            ["%W", "Số thứ tự tuần trong năm (Thứ hai là ngày đầu tuần, 00-53)", "35"],
            ["%c", "Chuỗi ngày giờ đầy đủ theo chuẩn địa phương (locale)", "Wed Sep  2 14:30:00 2026"],
            ["%C", "Thế kỷ (2 chữ số đầu của năm, năm chia nguyên cho 100)", "20"],
            ["%x / %X", "Định dạng Ngày địa phương / Định dạng Giờ địa phương", "09/02/26 / 14:30:00"],
            ["%%", "In ra ký tự phần trăm % nguyên bản", "%"],
            ["%G", "Năm theo chuẩn tuần ISO 8601", "2026"],
            ["%u", "Thứ trong tuần chuẩn ISO 8601 (1-7, trong đó 1 là Thứ hai)", "3"],
            ["%V", "Số thứ tự tuần chuẩn ISO 8601 (01-53)", "36"]
          ]
        },
        code: String.raw`import datetime

d = datetime.datetime(2026, 9, 2, 14, 30, 0)
print(d.strftime("Ngày %d/%m/%Y (%A) - %I:%M %p"))
print(d.strftime("Thứ %%w=%w | Thứ ISO %%u=%u | Ngày thứ %j của năm"))`.trim(),
        output: String.raw`Ngày 02/09/2026 (Wednesday) - 02:30 PM
Thứ %w=3 | Thứ ISO %u=3 | Ngày thứ 245 của năm`.trim(),
        note: "Phân biệt %w và %u: với %w thì Chủ nhật là 0 (0..6); còn với %u chuẩn ISO thì Thứ hai là 1 và Chủ nhật là 7 (1..7)."
      },
      {
        heading: "8. Tạo và Sử dụng Module (.py)",
        content: "<p>Mỗi tập tin mã nguồn Python có đuôi <code>.py</code> chính là một <strong>Module</strong> chứa các hàm, hằng số và biến để nạp vào chương trình khác. Có 4 cú pháp <code>import</code> chuẩn:</p><ul><li><code>import my_module</code> &rarr; Gọi qua tên module: <code>my_module.ham()</code>.</li><li><code>import math as m</code> &rarr; Đặt bí danh ngắn gọn: <code>m.pi</code>, <code>m.sqrt(9)</code>.</li><li><code>from math import pi, e</code> &rarr; Chỉ nạp các thành phần chỉ định, gọi trực tiếp <code>pi</code> không cần tiền tố <code>math.</code>.</li><li><code>from math import *</code> &rarr; Nạp toàn bộ các tên công khai trong module vào không gian tên hiện tại (cẩn thận xung đột trùng tên hàm).</li></ul>",
        code: String.raw`import math as m
from math import pi, e

print("Dùng bí danh m.sqrt(16) =", m.sqrt(16))
print("Gọi trực tiếp pi =", round(pi, 4), "| e =", round(e, 4))`.trim(),
        output: String.raw`Dùng bí danh m.sqrt(16) = 4.0
Gọi trực tiếp pi = 3.1416 | e = 2.7183`.trim()
      }
    ]
  },

  // =========================================================================
  // CHƯƠNG 6: PHÂN TÍCH DỮ LIỆU VỚI NUMPY
  // =========================================================================
  {
    id: "ch6-numpy",
    number: 6,
    title: "Phân tích dữ liệu với NumPy",
    subtitle: "Mảng nhiều chiều ndarray, quy ước trục axis=0/axis=1, Slicing & Fancy Indexing, ghép tách ma trận và Đại số tuyến tính",
    badge: "Slide NumPy (18 trang)",
    keyPoints: [
      "NumPy (Numerical Python) xử lý mảng số nhiều chiều, vector & ma trận nhanh vượt trội so với Python List nhờ lưu trữ đồng nhất và vector hóa C",
      "Quy ước trục ma trận 2D: axis=0 tính DỌC theo từng cột (gộp các hàng), axis=1 tính NGANG theo từng hàng (gộp các cột)",
      "np.arange(start, stop, step) sinh dãy số thỏa start <= value < stop; reshape(..., -1) tự động tính kích thước chiều còn lại",
      "Đọc/lưu file: np.save / np.load (.npy), np.savez (.npz lưu nhiều mảng), np.savetxt / np.loadtxt (file văn bản)",
      "Phân biệt nhân ma trận đại số tuyến tính (np.dot(A, B), A.dot(B), A @ B) với nhân từng phần tử / vô hướng (A * B, arr * k)",
      "Phân biệt np.max(arr) (cực đại 1 mảng) với np.maximum(A, B) (đối chiếu từng phần tử giữa 2 mảng); sắp giảm chỉ số bằng np.argsort(-arr)"
    ],
    sections: [
      {
        heading: "1. Giới thiệu NumPy, Khởi tạo mảng & Quy ước trục axis",
        content: "<p><strong>NumPy (Numerical Python)</strong> là thư viện nền tảng cho tính toán khoa học trong Python. Cài đặt bằng <code>pip install numpy</code> và nạp chuẩn <code>import numpy as np</code>.</p><ul><li><strong>Ưu thế vượt trội so với List:</strong> Mảng <code>ndarray</code> lưu trữ đồng nhất một kiểu dữ liệu trên vùng nhớ liên tục, cho phép thực hiện các phép toán vector hóa trên ma trận và mảng nhiều chiều nhanh gấp hàng chục đến hàng trăm lần vòng lặp List.</li><li><strong>Thuộc tính &amp; Chiều:</strong> <code>arr.shape</code> trả về tuple kích thước <code>(số_hàng, số_cột, ...)</code>; <code>dtype</code> chỉ định kiểu dữ liệu (<code>int32</code>, <code>float64</code>...).</li><li><strong>Quy ước <code>axis</code> trên ma trận 2D:</strong><ul><li><code>axis=0</code>: Thao tác <strong>dọc theo cột</strong> (gộp xuyên qua các hàng &rarr; chiều hàng bị thu gọn).</li><li><code>axis=1</code>: Thao tác <strong>ngang theo hàng</strong> (gộp xuyên qua các cột &rarr; chiều cột bị thu gọn).</li></ul></li><li><strong>Các hàm tạo mảng thông dụng:</strong> <code>np.array([...], dtype=...)</code>, <code>np.zeros(shape)</code>, <code>np.ones(shape)</code>, <code>np.full(shape, fill_value)</code>, <code>np.arange(start, stop, step)</code> (lấy các giá trị thỏa <code>start &lt;= value &lt; stop</code>), <code>np.eye(N)</code> / <code>np.identity(N)</code> (ma trận đơn vị), <code>np.diag(v)</code> (tạo ma trận đường chéo hoặc trích đường chéo), <code>np.random.seed(s)</code> &amp; <code>np.random.randn(r, c)</code> (số ngẫu nhiên phân phối chuẩn tắc $\\mu=0, \\sigma^2=1$).</li></ul>",
        code: String.raw`import numpy as np

a = np.arange(1, 10, 2)               # 1 <= val < 10, bước 2
f = np.full((2, 3), 7, dtype=np.int32)
I = np.eye(3)
D = np.diag([10, 20, 30])

print("arange(1, 10, 2):", a)
print("full((2,3), 7):\n", f, "| shape:", f.shape)
print("diag([10,20,30]):\n", D)`.trim(),
        output: String.raw`arange(1, 10, 2): [1 3 5 7 9]
full((2,3), 7):
 [[7 7 7]
 [7 7 7]] | shape: (2, 3)
diag([10,20,30]):
 [[10  0  0]
 [ 0 20  0]
 [ 0  0 30]]`.trim()
      },
      {
        heading: "2. Đọc và Lưu file dữ liệu NumPy (.npy, .npz, .txt)",
        content: "<p>NumPy hỗ trợ lưu trữ mảng ra đĩa ở cả định dạng nhị phân tối ưu tốc độ lẫn định dạng văn bản thuần:</p>",
        table: {
          headers: ["Hàm NumPy", "Định dạng file", "Công dụng"],
          rows: [
            ["np.save('file.npy', arr)", "Nhị phân .npy", "Lưu một mảng ndarray duy nhất ra đĩa"],
            ["np.savez('file.npz', a=arr1, b=arr2)", "Nén nhiều mảng .npz", "Đóng gói nhiều mảng vào chung 1 file theo tên khóa"],
            ["np.load('file.npy' | 'file.npz')", ".npy hoặc .npz", "Đọc lại mảng (.npy trả về ndarray; .npz trả về đối tượng truy cập kiểu data['a'])"],
            ["np.savetxt('file.txt', arr, fmt='%.2f')", "Văn bản .txt / .csv", "Ghi mảng 1D/2D ra file text có thể mở xem bằng Notepad"],
            ["np.loadtxt('file.txt')", "Văn bản .txt / .csv", "Đọc dữ liệu số từ file văn bản vào mảng ndarray"]
          ]
        }
      },
      {
        heading: "3. Truy xuất, Slicing & Fancy Indexing ma trận 2D",
        content: "<p>Khác với List 2D phải viết <code>X[i][j]</code>, NumPy cho phép truyền đồng thời các chiều trong một cặp ngoặc vuông duy nhất <code>X[hàng, cột]</code>:</p><ul><li><code>X[i, j]</code>: Phần tử ở hàng <code>i</code>, cột <code>j</code>.</li><li><code>X[1:3, 1:3]</code>: Khối con hàng 1..2, cột 1..2.</li><li><code>X[:2, :2]</code>: Khối góc trên bên trái <code>2x2</code>; <code>X[-2:, -2:]</code>: Khối góc dưới bên phải <code>2x2</code>.</li><li><strong>Fancy Indexing:</strong> Truyền một danh sách chỉ số như <code>X[[0, 2], :]</code> để trích xuất đồng thời các hàng rời rạc (hàng 0 và hàng 2).</li></ul>",
        code: String.raw`import numpy as np

X = np.arange(1, 17).reshape(4, 4)
print("Ma trận X:\n", X)
print("X[1:3, 1:3]:\n", X[1:3, 1:3])
print("X[-2:, -2:]:\n", X[-2:, -2:])
print("Fancy indexing X[[0, 2], :]:\n", X[[0, 2], :])`.trim(),
        output: String.raw`Ma trận X:
 [[ 1  2  3  4]
 [ 5  6  7  8]
 [ 9 10 11 12]
 [13 14 15 16]]
X[1:3, 1:3]:
 [[ 6  7]
 [10 11]]
X[-2:, -2:]:
 [[11 12]
 [15 16]]
Fancy indexing X[[0, 2], :]:
 [[ 1  2  3  4]
 [ 9 10 11 12]]`.trim()
      },
      {
        heading: "4. Biến đổi hình dạng, Ghép & Tách ma trận",
        content: "<ul><li><strong>Chuyển vị &amp; Đổi chiều:</strong> <code>np.transpose(X)</code> hoặc <code>X.T</code> đổi hàng thành cột; <code>X.reshape(r, c)</code> đổi hình dạng mà vẫn bảo toàn tổng số phần tử (truyền <strong><code>-1</code></strong> ở 1 chiều để NumPy tự suy ra kích thước còn lại).</li><li><strong>Thêm chiều mới:</strong> <code>np.expand_dims(arr, axis=0 | 1)</code> chèn thêm một trục có kích thước bằng <code>1</code> (ví dụ biến vector <code>(4,)</code> thành ma trận hàng <code>(1, 4)</code> hoặc ma trận cột <code>(4, 1)</code>).</li><li><strong>Ghép mảng:</strong><ul><li><code>np.concatenate((A, B), axis=0 | 1)</code>: Nối dọc theo trục đã tồn tại.</li><li><code>np.stack((A, B), axis=...)</code>: Xếp chồng tạo ra trục chiều mới.</li><li><code>np.vstack((A, B))</code> (ghép theo chiều dọc - chồng thêm hàng), <code>np.hstack((A, B))</code> (ghép theo chiều ngang - nối thêm cột), <code>np.dstack((A, B))</code> (ghép theo chiều sâu trục thứ 3).</li></ul></li><li><strong>Tách mảng:</strong> <code>np.split(arr, indices_or_sections, axis=...)</code> cùng các hàm chuyên biệt <code>np.vsplit</code> (tách ngang thành nhiều khối hàng), <code>np.hsplit</code> (tách dọc thành nhiều khối cột), <code>np.dsplit</code> (tách theo chiều sâu).</li></ul>",
        code: String.raw`import numpy as np

v = np.arange(6)
M = v.reshape(2, -1)          # Tự tính cột = 6 // 2 = 3
print("reshape(2, -1):\n", M)
print("expand_dims(v, axis=0) shape:", np.expand_dims(v, axis=0).shape)

A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])
print("vstack:\n", np.vstack((A, B)))
print("hstack:\n", np.hstack((A, B)))
left, right = np.hsplit(np.hstack((A, B)), 2)
print("Sau hsplit phần trái:\n", left)`.trim(),
        output: String.raw`reshape(2, -1):
 [[0 1 2]
 [3 4 5]]
expand_dims(v, axis=0) shape: (1, 6)
vstack:
 [[1 2]
 [3 4]
 [5 6]
 [7 8]]
hstack:
 [[1 2 5 6]
 [3 4 7 8]]
Sau hsplit phần trái:
 [[1 2]
 [3 4]]`.trim()
      },
      {
        heading: "5. Đại số tuyến tính (np.linalg) & Phép nhân Ma trận",
        content: "<ul><li><code>A.T</code>: Ma trận chuyển vị.</li><li><code>np.linalg.pinv(A)</code>: Ma trận giả nghịch đảo Moore-Penrose (hoạt động cả khi ma trận không vuông hoặc suy biến; với ma trận vuông khả nghịch kết quả trùng với nghịch đảo $A^{-1}$).</li><li><code>np.linalg.det(A)</code>: Định thức của ma trận vuông ($\\det(A)$).</li><li><code>np.trace(A)</code>: Vết của ma trận (tổng các phần tử nằm trên đường chéo chính).</li><li><code>np.linalg.norm(A, ord='fro')</code>: Chuẩn Frobenius của ma trận ($\\sqrt{\\sum_{i,j} |a_{ij}|^2}$).</li><li><strong>Phân biệt cực kỳ quan trọng khi nhân ma trận:</strong><ul><li><code>np.dot(A, B)</code>, <code>A.dot(B)</code> hoặc toán tử <strong><code>A @ B</code></strong>: Phép <strong>nhân ma trận đại số tuyến tính</strong> (số cột của $A$ phải bằng số hàng của $B$).</li><li><code>A * B</code> hoặc <code>A * k</code>: Phép <strong>nhân từng phần tử tương ứng</strong> (element-wise / Hadamard) hoặc nhân vô hướng từng phần tử với hằng số $k$.</li></ul></li></ul>",
        code: String.raw`import numpy as np

A = np.array([[1.0, 2.0], [3.0, 4.0]])
B = np.array([[2.0, 0.0], [1.0, 3.0]])

print("det(A) =", round(np.linalg.det(A), 2), "| trace(A) =", np.trace(A))
print("Chuẩn Frobenius norm(A) =", round(np.linalg.norm(A, ord='fro'), 4))
print("Nhân ma trận A @ B:\n", A @ B)
print("Nhân từng vị trí A * B:\n", A * B)
print("Giả nghịch đảo pinv(A):\n", np.round(np.linalg.pinv(A), 2))`.trim(),
        output: String.raw`det(A) = -2.0 | trace(A) = 5.0
Chuẩn Frobenius norm(A) = 5.4772
Nhân ma trận A @ B:
 [[ 4.  6.]
 [10. 12.]]
Nhân từng vị trí A * B:
 [[ 2.  0.]
 [ 3. 12.]]
Giả nghịch đảo pinv(A):
 [[-2.   1. ]
 [ 1.5 -0.5]]`.trim()
      },
      {
        heading: "6. Thống kê theo trục, keepdims, So sánh & Sắp xếp chỉ số",
        content: "<ul><li><strong>Hàm gộp thống kê:</strong> <code>min</code>, <code>max</code>, <code>mean</code>, <code>sum</code> đi kèm <code>axis=0</code> (theo cột) hoặc <code>axis=1</code> (theo hàng). Thêm tham số <strong><code>keepdims=True</code></strong> để giữ nguyên số chiều mảng kết quả (ví dụ từ <code>(2, 3)</code> gộp <code>axis=1, keepdims=True</code> ra <code>(2, 1)</code> thay vì <code>(2,)</code>), giúp chia chuẩn hóa broadcasting không bị lệch trục.</li><li><code>np.minimum(A, B)</code> &amp; <code>np.maximum(A, B)</code>: So sánh đối chiếu <strong>từng cặp vị trí</strong> giữa hai mảng $A$ và $B$ để giữ lại giá trị nhỏ hơn / lớn hơn tại mỗi ô.</li><li><code>np.argmin(arr)</code> &amp; <code>np.argmax(arr)</code>: Trả về <strong>chỉ số vị trí (index)</strong> của phần tử nhỏ nhất / lớn nhất.</li><li><code>np.argsort(arr)</code>: Trả về mảng các <strong>chỉ số vị trí</strong> sau khi sắp xếp tăng dần. Mẹo sắp xếp giảm dần theo chỉ số trong slide: dùng dấu trừ <strong><code>np.argsort(-arr)</code></strong>!</li><li><code>np.exp(arr)</code>: Tính hàm mũ cơ số tự nhiên $e^{x}$ cho từng phần tử trong mảng.</li></ul>",
        code: String.raw`import numpy as np

M = np.array([[10, 50, 30], [40, 20, 60]])
print("sum(axis=0) dọc cột: ", M.sum(axis=0))
print("mean(axis=1, keepdims=True):\n", M.mean(axis=1, keepdims=True))

u = np.array([15, 40, 25])
v = np.array([20, 10, 30])
print("np.maximum(u, v):", np.maximum(u, v))
print("argmax(u) =", np.argmax(u))
print("argsort(+u) tăng dần:", np.argsort(u))
print("argsort(-u) giảm dần:", np.argsort(-u))`.trim(),
        output: String.raw`sum(axis=0) dọc cột:  [50 70 90]
mean(axis=1, keepdims=True):
 [[30.]
 [40.]]
np.maximum(u, v): [20 40 30]
argmax(u) = 1
argsort(+u) tăng dần: [0 2 1]
argsort(-u) giảm dần: [1 2 0]`.trim()
      }
    ]
  },

  // =========================================================================
  // CHƯƠNG 7: TRỰC QUAN HÓA DỮ LIỆU VỚI MATPLOTLIB
  // =========================================================================
  {
    id: "ch7-matplotlib",
    number: 7,
    title: "Trực quan hóa dữ liệu với Matplotlib",
    subtitle: "Biểu đồ 2D, 5 quy tắc Pie Chart, Bar ghép cột, Contour, Đồ thị 3D mplot3d, công thức TeX và chia lưới Subplots",
    badge: "Slide Lý thuyết & Bài tập Matplotlib (55 trang)",
    keyPoints: [
      "Nạp chuẩn import matplotlib.pyplot as plt; hỗ trợ cả giao diện hàm pyplot lẫn hướng đối tượng fig = plt.figure(), ax = fig.add_axes([0,0,1,1])",
      "Mã định dạng nhanh: màu 'k' là Black ('b' là Blue); marker '.', 'o', 'x', 'D', 'H', 's', '+'; nét '-' (liền), '--' (đứt), '-.' (gạch chấm), ':' (chấm)",
      "5 quy tắc vàng khi vẽ Pie Chart: tổng đúng 100%, ít hơn 6 thành phần, không dùng khi các tỷ lệ xấp xỉ nhau, nên sắp xếp giá trị, tránh 3D/xoay nghiêng",
      "Bar ghép nhiều nhóm cột song song: dịch tọa độ X + 0.25 hoặc dùng align='edge' với width âm (-w) và dương (+w); xuất ảnh với savefig(..., dpi=150)",
      "Đồ thị 3D (mpl_toolkits.mplot3d, projection='3d'): plot3D, scatter3D, contour3D, plot_wireframe, plot_surface (cmap, vmin, vmax), plot_trisurf",
      "Bố cục đa khung vẽ: plt.subplot(2,2,(3,4)) gộp ô, plt.subplots(2,2, sharex=True), plt.subplot2grid(shape, loc, rowspan, colspan) kèm plt.tight_layout()"
    ],
    sections: [
      {
        heading: "1. Cài đặt, Nhóm hàm Pyplot & Giao diện Hướng đối tượng (OO API)",
        content: "<p>Cài đặt thư viện qua <code>pip install matplotlib</code> hoặc <code>conda install matplotlib</code>, khai báo chuẩn <code>import matplotlib.pyplot as plt</code>.</p><ul><li><strong>13 hàm vẽ biểu đồ cốt lõi:</strong> <code>plot</code> (đường), <code>bar</code> (cột đứng), <code>barh</code> (cột ngang), <code>boxplot</code> (hộp &amp; râu), <code>hist</code> (tần suất 1D), <code>hist2d</code> (tần suất 2D), <code>pie</code> (tròn), <code>quiver</code> (trường vector mũi tên), <code>polar</code> (tọa độ cực), <code>scatter</code> (phân tán), <code>stackplot</code> (miền xếp chồng), <code>stem</code> (thân &amp; lá rời rạc), <code>step</code> (bậc thang).</li><li><strong>Nhóm hàm xử lý ảnh:</strong> <code>plt.imread()</code> (đọc ảnh thành mảng NumPy), <code>plt.imshow()</code> (hiển thị ảnh lên trục), <code>plt.imsave()</code> (lưu mảng thành file ảnh).</li><li><strong>Nhóm hàm Figure &amp; Axis:</strong> <code>figure()</code>, <code>axes()</code>, <code>title()</code>, <code>xlabel()</code>, <code>ylabel()</code>, <code>xlim()</code>, <code>ylim()</code>, <code>xticks()</code>, <code>yticks()</code>, <code>xscale()</code>, <code>yscale()</code>, <code>legend()</code>, <code>grid()</code>, <code>colorbar()</code>, <code>savefig()</code>, <code>show()</code>, <code>close()</code>.</li><li><strong>Giao diện Hướng đối tượng (Object-Oriented API):</strong> Chủ động khởi tạo khung hình <code>fig = plt.figure()</code> và vùng trục <code>ax = fig.add_axes([0, 0, 1, 1])</code> (danh sách 4 số <code>[left, bottom, width, height]</code> tính theo tỷ lệ khung hình). Lưu ý phương thức đặt nhãn trên <code>Axes</code> có tiền tố <code>set_</code>: <code>ax.set_title()</code>, <code>ax.set_xlabel()</code>, <code>ax.set_ylabel()</code>, <code>ax.legend()</code>.</li></ul>",
        code: String.raw`import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, 2 * np.pi, 50)
fig = plt.figure(figsize=(6, 3.5))
ax = fig.add_axes([0, 0, 1, 1])
ax.plot(x, np.sin(x), label="sin(x)")
ax.set_title("Giao diện Hướng đối tượng (OO API)")
ax.set_xlabel("Góc (rad)")
ax.set_ylabel("Biên độ")
ax.legend()
# plt.show()`.trim()
      },
      {
        heading: "2. Bảng mã định dạng Màu sắc, Marker & Kiểu đường",
        content: "<p>Trong <code>plt.plot(x, y, fmt)</code>, chuỗi định dạng tắt <code>fmt</code> ghép gọn 3 thuộc tính (ví dụ <code>'ro--'</code> là màu đỏ, điểm tròn, nét đứt) hoặc truyền tường minh qua tham số <code>color</code>, <code>marker</code>, <code>linestyle</code>:</p>",
        table: {
          headers: ["Nhóm định dạng", "Mã ký hiệu & Tên gọi chuẩn theo Slide"],
          rows: [
            ["Màu sắc (Color)", "'b': Blue (xanh dương) | 'g': Green (xanh lá) | 'r': Red (đỏ) | 'c': Cyan (xanh lơ) | 'm': Magenta (hồng tím) | 'y': Yellow (vàng) | 'k': Black (đen) | 'w': White (trắng)"],
            ["Điểm đánh dấu (Marker)", "'.': Point (chấm nhỏ) | 'o': Circle (hình tròn) | 'x': X marker | 'D': Diamond (hình thoi) | 'H': Hexagon (lục giác) | 's': Square (hình vuông) | '+': Plus (dấu cộng)"],
            ["Kiểu đường (Line style)", "'-': Solid (nét liền mặc định) | '--': Dashed (nét đứt) | '-.': Dash-dot (gạch chấm) | ':': Dotted (nét chấm chấm)"]
          ]
        },
        note: "Cẩn thận bẫy ký tự màu: màu Đen là 'k' (chữ cuối của blacK), còn 'b' là màu Xanh dương (Blue)!"
      },
      {
        heading: "3. Line Plot, Tọa độ cực (Polar) & 5 Quy tắc thiết kế Pie Chart",
        content: "<ul><li><strong>Line Plot &amp; Polar Plot:</strong> Vẽ đường chuẩn 2D với <code>plt.plot()</code>; để vẽ đường xoắn ốc hoặc đồ thị góc trong hệ tọa độ cực dùng <code>plt.polar(theta, r)</code>.</li><li><strong>Pie Chart (Biểu đồ tròn):</strong> Dùng <code>plt.pie(values, labels=..., autopct='%1.2f%%', explode=...)</code> kết hợp lệnh <strong><code>plt.axis('equal')</code></strong> để khóa tỷ lệ trục X:Y bằng nhau, giúp hình tròn không bị biến dạng thành hình elip.</li><li><strong>5 quy tắc bắt buộc lưu ý khi dùng Pie Chart (theo slide):</strong><ol><li>Tổng tất cả các phần phải hợp thành một chỉnh thể <strong>100%</strong>.</li><li>Chỉ phát huy hiệu quả khi có <strong>ít hơn 6 thành phần</strong> (<code>&lt; 6</code> lát cắt).</li><li><strong>Không nên dùng</strong> khi tỷ lệ các thành phần tương đương nhau (mắt người khó phân biệt góc gần bằng nhau &rarr; nên chuyển sang Bar chart).</li><li>Nên <strong>sắp xếp các giá trị</strong> theo thứ tự tăng/giảm hợp lý để dễ đối chiếu.</li><li><strong>Tránh dùng hiệu ứng 3D hoặc góc nhìn nghiêng</strong> vì phối cảnh làm méo tỷ lệ diện tích thực tế.</li></ol></li></ul>",
        code: String.raw`import matplotlib.pyplot as plt
import numpy as np

# Đường xoắn ốc trên hệ tọa độ cực
theta = np.linspace(0, 4 * np.pi, 200)
r = 0.5 * theta
plt.figure()
plt.polar(theta, r, 'm-')

# Biểu đồ tròn chuẩn (< 6 phần, hiển thị % 2 số lẻ, tròn đều)
plt.figure()
ty_le = [45, 25, 18, 12]
nhan = ["Python", "C/C++", "Java", "Khác"]
plt.pie(ty_le, labels=nhan, autopct="%1.2f%%", startangle=90)
plt.axis("equal")
plt.title("Tỷ lệ ngôn ngữ lập trình")`.trim()
      },
      {
        heading: "4. Bar Plot (Đơn & Ghép cột), Histogram, Scatter, Stackplot & Contour 2D",
        content: "<ul><li><strong>Bar Plot:</strong> Cột đứng <code>plt.bar()</code>, cột ngang <code>plt.barh()</code>. Để vẽ <strong>biểu đồ cột ghép song song (grouped bars)</strong> không đè lên nhau, slide trình bày 2 kỹ thuật kinh điển:<ul><li><em>Cách 1 (Dịch tọa độ):</em> Với mảng chỉ số <code>X = np.arange(N)</code> và bề rộng <code>w = 0.25</code>, vẽ các nhóm tại <code>X + 0.00</code>, <code>X + 0.25</code>, <code>X + 0.50</code>.</li><li><em>Cách 2 (Dùng <code>align='edge'</code>):</em> Đặt <code>align='edge'</code> và truyền bề rộng âm <code>width=-0.3</code> (mở sang trái tâm <code>X</code>) cho nhóm 1, bề rộng dương <code>width=+0.3</code> (mở sang phải tâm <code>X</code>) cho nhóm 2.</li></ul>Xuất biểu đồ ra file độ phân giải cao bằng <code>plt.savefig('bieu_do.png', dpi=150)</code>.</li><li><strong>Histogram:</strong> <code>plt.hist(data, bins=20)</code> chia miền giá trị thành các khoảng (<code>bins</code>) để đếm tần suất phân bố dữ liệu liên tục.</li><li><strong>Scatter &amp; Stackplot:</strong> <code>plt.scatter(x, y)</code> vẽ đám mây điểm phân tán kèm lưới <code>plt.grid(True, linestyle='--')</code>; <code>plt.stackplot(x, y1, y2, ...)</code> vẽ biểu đồ miền xếp chồng theo thời gian.</li><li><strong>Contour 2D (Đường đồng mức):</strong> Dùng <code>X, Y = np.meshgrid(x, y)</code> tạo lưới tọa độ phẳng từ 2 vector 1D, tính hàm mặt <code>Z = f(X, Y)</code> rồi vẽ nét đồng mức <code>plt.contour(X, Y, Z)</code> hoặc tô màu đặc <code>plt.contourf(X, Y, Z, cmap='viridis')</code> kèm thang chú giải màu <code>plt.colorbar()</code>.</li></ul>",
        code: String.raw`import matplotlib.pyplot as plt
import numpy as np

# Bar ghép 2 cột song song bằng align='edge' và width âm/dương
X = np.arange(4)
nam_2025 = [20, 35, 30, 25]
nam_2026 = [25, 42, 34, 30]

plt.figure()
plt.bar(X, nam_2025, width=-0.35, align="edge", color="b", label="2025")
plt.bar(X, nam_2026, width=+0.35, align="edge", color="g", label="2026")
plt.xticks(X, ["Q1", "Q2", "Q3", "Q4"])
plt.grid(True, linestyle="--", alpha=0.5)
plt.legend()
# plt.savefig("bar_ghep.png", dpi=150)

# Contour 2D với meshgrid & colorbar
g = np.linspace(-3, 3, 100)
GX, GY = np.meshgrid(g, g)
GZ = np.sin(GX) * np.cos(GY)
plt.figure()
cp = plt.contourf(GX, GY, GZ, levels=20, cmap="viridis")
plt.colorbar(cp)`.trim()
      },
      {
        heading: "5. Đồ thị 3 Chiều (3D Plotting với mpl_toolkits.mplot3d)",
        content: "<p>Để vẽ không gian 3 chiều, nạp <code>from mpl_toolkits import mplot3d</code> và khởi tạo hệ trục 3D bằng <code>ax = plt.axes(projection='3d')</code>:</p><ul><li><code>ax.plot3D(x, y, z)</code>: Vẽ đường cong 3D trong không gian (ví dụ đường xoắn lò xo).</li><li><code>ax.scatter3D(x, y, z, c=z, cmap=...)</code> (hoặc <code>ax.scatter</code>): Vẽ tập hợp các điểm phân tán 3D.</li><li><code>ax.contour3D(X, Y, Z, 50, cmap=...)</code>: Vẽ các lớp đường đồng mức xếp tầng trong không gian 3D.</li><li><code>ax.plot_wireframe(X, Y, Z, color='black')</code>: Vẽ bề mặt 3D dưới dạng khung lưới dây.</li><li><code>ax.plot_surface(X, Y, Z, cmap='viridis' | 'jet', vmin=..., vmax=...)</code>: Vẽ mặt cong 3D tô màu liên tục theo độ cao <code>Z</code> (<code>vmin</code>, <code>vmax</code> giới hạn dải ánh xạ màu).</li><li><code>ax.plot_trisurf(x, y, z, cmap=...)</code>: Vẽ mặt 3D bằng lưới tam giác hóa (<em>triangulated surface</em>) từ các điểm rời rạc không cần lập lưới chữ nhật đều.</li></ul>",
        code: String.raw`import matplotlib.pyplot as plt
from mpl_toolkits import mplot3d
import numpy as np

u = np.linspace(-3, 3, 40)
X, Y = np.meshgrid(u, u)
Z = np.sin(np.sqrt(X ** 2 + Y ** 2))

fig = plt.figure(figsize=(7, 5))
ax = plt.axes(projection="3d")
surf = ax.plot_surface(X, Y, Z, cmap="jet", vmin=-1.0, vmax=1.0)
ax.set_title("Mặt cong 3D plot_surface")
fig.colorbar(surf)`.trim()
      },
      {
        heading: "6. Văn bản, Ký hiệu Toán học TeX & Chia khung Subplots",
        content: "<ul><li><strong>Hiển thị chữ &amp; Mũi tên chú thích:</strong><ul><li><code>plt.suptitle('Tiêu đề lớn')</code>: Tiêu đề chung ở đỉnh toàn bộ Figure.</li><li><code>plt.figtext(x, y, 'chữ')</code>: Viết chữ theo tọa độ chuẩn hóa <code>[0..1]</code> của toàn Figure.</li><li><code>plt.text(x, y, 'chữ', bbox=dict(facecolor='yellow', alpha=0.5))</code>: Viết chữ tại tọa độ dữ liệu <code>(x, y)</code> kèm khung hộp nền <code>bbox</code>.</li><li><code>plt.annotate('Đỉnh cực đại', xy=(x0, y0), xytext=(x1, y1), arrowprops=dict(facecolor='black', shrink=0.05))</code>: Vẽ mũi tên chỉ từ vị trí chữ <code>xytext</code> tới điểm dữ liệu <code>xy</code>.</li></ul></li><li><strong>Biểu thức toán học TeX (MathText):</strong> Truyền chuỗi raw string <code>r'$...$'</code> để hiển thị công thức toán học chuẩn đẹp, ví dụ <code>r'$\\alpha_i &gt; \\beta_i$'</code>.</li><li><strong>3 cơ chế chia nhiều biểu đồ con (Subplots):</strong><ol><li><code>plt.subplot(nrows, ncols, index)</code>: Đánh số ô từ <code>1</code> (trái sang phải, trên xuống dưới). Hỗ trợ <strong>gộp nhiều ô liên tiếp</strong> bằng tuple, ví dụ <code>plt.subplot(2, 2, (3, 4))</code> gộp cả hàng dưới thành 1 khung rộng!</li><li><code>fig, axs = plt.subplots(2, 2, sharex=True)</code>: Tạo lưới trục 2x2 trả về mảng 2D <code>axs[i, j]</code> có dùng chung trục hoành.</li><li><code>plt.subplot2grid((3, 3), (0, 0), rowspan=1, colspan=3)</code>: Chia lưới theo tọa độ dòng-cột <code>0-based</code> và kéo giãn nhiều hàng/cột giống gộp ô bảng HTML. Luôn gọi <strong><code>plt.tight_layout()</code></strong> ở cuối để tự động căn khoảng đệm không bị chồng lấn nhãn trục.</li></ol></li></ul>",
        code: String.raw`import matplotlib.pyplot as plt
import numpy as np

x = np.linspace(0, np.pi, 100)
y = np.sin(x)

plt.figure(figsize=(8, 5))
plt.suptitle("Bố cục nhiều phân vùng & Chú thích TeX")

# Ô 1 và Ô 2 ở hàng trên, gộp (3, 4) ở toàn bộ hàng dưới
plt.subplot(2, 2, 1)
plt.plot(x, y, "b-")
plt.title(r"Hàm $\sin(x)$ với $\alpha_i > \beta_i$")

plt.subplot(2, 2, 2)
plt.plot(x, np.cos(x), "r--")
plt.text(0.5, 0.5, "Hộp bbox", bbox=dict(facecolor="yellow", alpha=0.4))

plt.subplot(2, 2, (3, 4))
plt.plot(x, y, "g-")
plt.annotate(
    "Cực đại (pi/2, 1)",
    xy=(np.pi / 2, 1.0),
    xytext=(2.0, 0.6),
    arrowprops=dict(facecolor="black", shrink=0.05)
)

plt.tight_layout()`.trim(),
        note: "Nhớ phân biệt chỉ số bắt đầu: plt.subplot(nrows, ncols, index) đánh số ô bắt đầu từ 1, còn plt.subplot2grid(shape, (row, col)) đánh chỉ số dòng/cột bắt đầu từ 0!"
      }
    ]
  }
];
